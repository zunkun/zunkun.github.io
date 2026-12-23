import initService from './services/initialization';

import themeConfig from './config/themeConfig';
import routeSegments from './config/routeSegments';

initService.start();

const config = {
  lang: 'zh-CN',
  title: '得時笔记',
  description: '记录工作，计算机技术',
  lastUpdated: true,
  themeConfig,
  head: [
    ['link', { rel: 'stylesheet', href: '/style/global.css' }],
    // ['script', { src: 'https://cdn.jsdelivr.net/npm/mermaid@10.2.0/dist/mermaid.min.js' }],
    ['script', { type: 'module', src: '/js/global.js' }],
  ],
  markdown: {
    lineNumbers: true,
  },
  vite: {
    // 主站拥有的一级路由段，构建期注入供主题里的路由守卫使用
    define: {
      __SITE_ROUTE_SEGMENTS__: JSON.stringify(routeSegments),
    },
  },
};

export default config;
