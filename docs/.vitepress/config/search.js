import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const srcDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

/**
 * 中文按二元词组（bigram）切分，连续中文不足两字时按单字切分；
 * 非 CJK 文本按整词切分。
 *
 * 注意：该函数会被 VitePress serializeFunctions 序列化后在浏览器端重建，
 * 模块级常量不会随函数一起带过去，因此正则必须内联在函数体内部。
 */
function tokenize(text = '') {
  const CJK_RE = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/;
  const SEGMENT_RE = /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]+|[^\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]+/gu;
  const tokens = [];
  for (const word of text.split(/[\n\r\p{Z}\p{P}]+/u)) {
    if (!word) continue;
    for (const seg of word.match(SEGMENT_RE) ?? []) {
      if (CJK_RE.test(seg)) {
        if (seg.length === 1) {
          tokens.push(seg);
        } else {
          for (let i = 0; i < seg.length - 1; i++) {
            tokens.push(seg.slice(i, i + 2));
          }
        }
      } else {
        tokens.push(seg.toLowerCase());
      }
    }
  }
  return tokens.filter(Boolean);
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * 生成搜索索引可识别的标题结构：
 * splitPageIntoSections 依赖 <hN>...<a href="#anchor"></a></hN> 拆分章节，
 * 每个标题对应一条索引记录，搜索结果标题为诗歌标题，链接跳转到对应锚点。
 */
function heading(anchor, title) {
  return `<h3 id="${escapeHtml(anchor)}">${escapeHtml(title)}<a href="#${encodeURIComponent(anchor)}"></a></h3>`;
}

/**
 * 把 /data/qtsl 下的 JSON 数据展开为可被索引的静态 HTML。
 * 页面正文由 Vue 组件在浏览器端渲染，搜索索引构建时只渲染 Markdown 源码，
 * 因此需要在这里手动展开数据。
 */
function renderQtslData(data) {
  let html = '';
  if (Array.isArray(data)) {
    // 同一章内标题完全相同的诗（如白居易多首同题《曲江感秋》），
    // 搜索结果无法区分，给重复标题追加序号
    const titleCount = {};
    for (const item of data) {
      if (item?.title) titleCount[item.title] = (titleCount[item.title] || 0) + 1;
    }
    for (const item of data) {
      if (!item?.content) continue;
      if (item.title) {
        // 诗歌：每首一条索引记录（仅索引标题 + 作者名占位以控制体积；
        // 标题后必须跟正文，否则 splitPageIntoSections 会丢弃空正文段落）
        let title = item.titledesc ? `${item.title}·${item.titledesc}〔${item.author}〕` : `${item.title}〔${item.author}〕`;
        if (titleCount[item.title] > 1 && item.poemindex) {
          title += `·其${item.poemindex}`;
        }
        html += heading(item.uid, title) + `<div>${escapeHtml(item.author)}</div>`;
      } else {
        // 按行阅读：行内容并入页面段落索引
        html += `<p>${escapeHtml(item.content)}</p>`;
      }
    }
  } else if (data && typeof data === 'object') {
    // 诗人作者：每位诗人一条索引记录
    for (const [name, info] of Object.entries(data)) {
      if (!info?.authordesc) continue;
      html += heading(name, name) + `<div>${escapeHtml(info.authordesc)}</div>`;
    }
  }
  return html;
}

// 匹配 md 源码中的数据导入，如：import poems from '/data/qtsl/卷一/poems.json'
const QTSL_IMPORT_RE = /import\s+\w+\s+from\s+['"](\/data\/qtsl\/[^'"]+\.json)['"]/g;

function renderQtslImports(mdSrc) {
  const imports = [...mdSrc.matchAll(QTSL_IMPORT_RE)];
  if (!imports.length) return '';
  let html = '';
  for (const [, jsonPath] of imports) {
    const file = path.join(srcDir, jsonPath);
    try {
      html += renderQtslData(JSON.parse(fs.readFileSync(file, 'utf-8')));
    } catch {
      // 数据文件缺失或解析失败时忽略，不影响正常页面
    }
  }
  return html;
}

/**
 * 本地搜索配置（VitePress 默认主题 local search）
 */
const search = {
  provider: 'local',
  options: {
    miniSearch: {
      options: {
        tokenize,
      },
    },
    _render: (mdSrc, env, md) => {
      const html = md.render(mdSrc, env);
      if (env.frontmatter?.search === false) return '';
      return html + renderQtslImports(mdSrc);
    },
    translations: {
      button: {
        buttonText: '搜索文档',
        buttonAriaLabel: '搜索文档',
      },
      modal: {
        displayDetails: '显示详细列表',
        resetButtonTitle: '清除查询条件',
        resetButtonAriaLabel: '清除查询条件',
        cancelButtonText: '取消',
        cancelButtonAriaLabel: '取消',
        noResultsText: '无法找到相关结果',
        footer: {
          selectText: '选择',
          selectKeyAriaLabel: '选择',
          navigateText: '切换',
          navigateUpKeyAriaLabel: '上箭头',
          navigateDownKeyAriaLabel: '下箭头',
          closeText: '关闭',
          closeKeyAriaLabel: 'esc',
        },
      },
    },
  },
};

export default search;
