// .vitepress/theme/index.js
/* global __SITE_ROUTE_SEGMENTS__ */
import DefaultTheme from 'vitepress/theme';
import { onMounted, watch, nextTick } from 'vue';
import { useRoute } from 'vitepress';
import mediumZoom from 'medium-zoom';
import Layout from './Layout.vue';
import GroupList from './GroupList.vue';
import PostList from './PostList.vue';
import PoemList from './PoemList.vue';
import AuthorPage from './AuthorPage.vue';
import LinePage from './LinePage.vue';
import QtslHome from './QtslHome.vue';

export default {
  ...DefaultTheme,
  // override the Layout with a wrapper component that
  // injects the slots
  Layout,
  enhanceApp(ctx) {
    DefaultTheme.enhanceApp(ctx);
    ctx.app.component('GroupList', GroupList);
    ctx.app.component('PostList', PostList);
    ctx.app.component('PoemList', PoemList);
    ctx.app.component('AuthorPage', AuthorPage);
    ctx.app.component('LinePage', LinePage);
    ctx.app.component('QtslHome', QtslHome);

    // 主站只接管自己的一级路由段。其余一级路径（例如 zunkun.github.io 下
    // 另一个仓库的 GitHub Pages，如 /liqingzhao/）交给浏览器做整页跳转，
    // 避免被 VitePress 的 SPA 路由拦截并渲染成主站 404。
    ctx.router.onBeforeRouteChange = to => {
      if (typeof window === 'undefined') return undefined;
      const pathname = to.split(/[?#]/)[0];
      const segment = pathname.split('/').filter(Boolean)[0];
      if (segment && !__SITE_ROUTE_SEGMENTS__.includes(segment)) {
        // 本地 dev server 对未知路径会回退到主站 SPA，继续用相对地址会反复刷新；
        // 因此开发环境直接跳到线上的独立站点。
        const url = import.meta.env.DEV && to.startsWith('/')
          ? `https://liuzunkun.com${to}`
          : to;
        window.location.assign(url);
        return false;
      }
      return undefined;
    };
  },

  setup() {
    const route = useRoute();
    const initZoom = () => {
      mediumZoom('img', {
        // background: 'var(--vp-c-bg)',
        background: '#efefef',
        container: 'body',
        scrollOffset: '20%',
        zIndex: 200,
        margin: 20,
      });
    };
    onMounted(() => {
      initZoom();
    });
    watch(
      () => route.path,
      () => nextTick(() => initZoom()),
    );
  },
};
