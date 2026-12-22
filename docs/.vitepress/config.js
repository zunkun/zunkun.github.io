import mathjax3 from 'markdown-it-mathjax3';
import initService from './services/initialization';
// import markdownItMermaid from '@wekanteam/markdown-it-mermaid';

import themeConfig from './config/themeConfig';
import routeSegments from './config/routeSegments';

initService.start();

const customElements = ['mjx-container', 'mo', 'math', 'mn', 'mi', 'mjx-assistive-mml', 'mrow'];

const config = {
  lang: 'zh-CN',
  title: '得時笔记',
  description: '记录工作，计算机技术',
  lastUpdated: true,
  themeConfig,
  head: [
    ['link', { rel: 'stylesheet', href: '/style/global.css' }],
    // ['script', { src: 'https://cdn.jsdelivr.net/npm/mermaid@10.2.0/dist/mermaid.min.js' }],
    ['script', { type: 'module', src: '/js/lazyload.js' }],
    ['script', { type: 'module', src: '/js/global.js' }],
    ['script', { type: 'module', src: '/js/mermaid.js' }],
  ],
  markdown: {
    lineNumbers: true,
    config: md => {
      // use more markdown-it plugins!
      // md.use(markdownItMermaid);
      md.use(mathjax3);
    },
  },
  vue: {
    template: {
      compilerOptions: {
        isCustomElement: tag => customElements.includes(tag),
      },
    },
  },
  vite: {
    // 主站拥有的一级路由段，构建期注入供主题里的路由守卫使用
    define: {
      __SITE_ROUTE_SEGMENTS__: JSON.stringify(routeSegments),
    },
    // 本地搜索索引模块体积较大（约 25MB），开发模式下 vite:esbuild 转换
    // 会附带 base64 内联 sourcemap（放大近 10 倍），导致 dev 进程堆内存
    // 超限 OOM。这里对该模块跳过 sourcemap。
    plugins: [
      {
        name: 'strip-local-search-index-sourcemap',
        enforce: 'post',
        transform(code, id) {
          if (id.startsWith('/@localSearchIndex')) {
            return { code, map: { mappings: '' } };
          }
        },
      },
    ],
  },
};

export default config;
