<template>
  <Layout>
    <template #layout-bottom>
     <div class="footer">
        {{theme.siteTitle}} {{new Date().getFullYear()}} &copy;
        <a href="https://beian.miit.gov.cn" target="_blank">{{theme.icp }}</a>
    </div>
    </template>
  </Layout>
</template>

<script setup>
import { useData } from 'vitepress';
import DefaultTheme from 'vitepress/theme';

const { Layout } = DefaultTheme;
const { theme } = useData();

</script>

<style scoped>
.footer {
  height: 60px;
  line-height: 60px;
  text-align: center;
  border-top: 1px solid #eee;
}
</style>

<style>
/* 仅缩短全唐诗录页面的底部留白，让“上一篇 / 下一篇”更靠近底部 */
.VPDoc:has(.vp-doc[class*="_qtsl_"]) {
  padding-bottom: 12px;
}

@media (min-width: 960px) {
  .VPDoc:has(.vp-doc[class*="_qtsl_"]) .content.content {
    padding-bottom: 16px;
  }
}

.volume-stats th,
.volume-stats td {
  text-align: center;
}

.volume-stats tbody td:nth-child(2),
.volume-stats tbody td:nth-child(5) {
  text-align: left;
}
</style>
