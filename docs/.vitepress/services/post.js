import { writeFileSync } from 'fs';
import { execSync } from 'child_process';
import { sync } from 'fast-glob';
import { folderIgnoreNames, getDateInfo, getDateStr, getFileTitle, getPageLink } from './utils';

const matter = require('gray-matter');

const postFilePath = 'docs/data/posts.json';

// git 提交日期缓存，保证日期确定性：同一文件无论何时何地打包，补全的日期都一样
const gitDateCache = new Map();

/**
 * 获取文件在 git 中的首次提交日期和最后提交日期
 * 未提交过的文件返回空值，由调用方回退到文件时间
 */
function getGitDates(filePath) {
  if (gitDateCache.has(filePath)) return gitDateCache.get(filePath);

  let dates = { first: null, last: null };
  try {
    const out = execSync(`git log --reverse --format=%ad --date=short -- "${filePath}"`, {
      encoding: 'utf-8',
    });
    const lines = out.split('\n').filter(Boolean);
    if (lines.length) {
      dates.first = lines[0];
      dates.last = lines[lines.length - 1];
    }
  } catch (error) {
    // 文件未提交或 git 不可用时忽略，走文件时间回退
  }

  gitDateCache.set(filePath, dates);
  return dates;
}

const postService = {
  /**
   * 检查目录下文档是否信息完整
   */
  start() {
    console.log('-----------------------------------');
    console.log('检查目录下文档是否信息完整');
    let items = [];

    const entries = sync('docs/**/*.md', {
      onlyFiles: true,
      objectMode: true,
      stats: true,
      markDirectories: true,
      ignore: folderIgnoreNames,
    });

    entries.forEach(entry => {
      // console.log(`检查文章 ${entry.path}`);

      const mtObj = matter.read(entry.path);
      if (!mtObj) return;

      const before = `${mtObj.data.title}|${mtObj.data.date}|${mtObj.data.udate}`;

      // 标题缺失时用文件名补全
      if (!mtObj.data.title) {
        mtObj.data.title = getFileTitle(entry);
      }

      // 日期缺失时用 git 首次提交日期补全（新文件回退到文件创建时间），
      // 补全后写入文档，提交到 git 后就固定不变了
      if (!mtObj.data.date) {
        const { first } = getGitDates(entry.path);
        mtObj.data.date = getDateStr(first || entry.stats.ctime);
      }

      // 更新时间缺失时用 git 最后提交日期补全（新文件回退到文件修改时间）
      if (!mtObj.data.udate) {
        const { last } = getGitDates(entry.path);
        mtObj.data.udate = getDateStr(last || entry.stats.mtime);
      }

      // 只有信息被补全时才写回文件，避免每次打包都重写所有文档
      const after = `${mtObj.data.title}|${mtObj.data.date}|${mtObj.data.udate}`;
      if (before !== after) {
        writeFileSync(entry.path, matter.stringify(mtObj));
        console.log(`补全文档信息: ${entry.path} (date: ${mtObj.data.date}, udate: ${mtObj.data.udate})`);
      }

      const item = {
        ...mtObj.data,
        ...getDateInfo(mtObj.data.date),
        fileName: entry.name,
        filePath: entry.path,
        link: getPageLink(entry.path),
      };

      if (mtObj.data.layout !== 'home' && item.title !== 'public') {
        items.push(item);
      }
    });

    items = items.sort((a, b) => new Date(b.date) - new Date(a.date));

    writeFileSync(postFilePath, JSON.stringify(items, null, '\t'));

    return Promise.resolve();
  },
};

export default postService;
