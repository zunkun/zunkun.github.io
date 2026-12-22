<template>
  <div class="page">
    <div class="authorlist" v-for="(author, key) in props.authorMap" :key="key">
      <div class="author-head" :id="author.author">
        <a :href="`#${author.author}`" class="authorlink">{{ author.author }}</a>
        <span class="author-period" v-if="author.period">{{ author.period }}</span>
        <span class="poem-count">共 {{ countPoems(author) }} 首</span>
      </div>
      <div class="authordesc" v-if="author.authordesc">{{ author.authordesc }}</div>

      <div v-for="(poems, charstyle) in author.charstyleMap" :key="charstyle" class="charstylelist">
        <div class="charstyle">
          <span class="charstyle-name">{{ charstyle }}</span>
          <span class="charstyle-count">{{ poems.length }} 首</span>
        </div>
        <div class="poemcols">
          <a
            class="poemtitle"
            :href="`poem.html#${poem.uid}`"
            v-for="(poem, key) in poems"
            :key="key"
          >
            <span class="idx">{{ poem.poemindex }}</span>
            <span class="t">{{ poem.title }}<span v-if="needFirstline(poem, poems) && poem.firstline" class="firstline">[{{ poem.firstline }}]</span></span>
          </a>
        </div>
      </div>
    </div>
    <BackTop />
  </div>
</template>

<script setup>
import BackTop from './BackTop.vue';

const props = defineProps({
  chapternum: Number,
  authorMap: Object,
});

const countPoems = author =>
  Object.values(author.charstyleMap || {}).reduce((sum, poems) => sum + poems.length, 0);

const needFirstline = (poem, poems) =>
  poems.filter(item => item.title === poem.title).length > 1;
</script>

<style scoped lang="less">
.page {
  --serif: 'Noto Serif SC', 'Source Han Serif SC', 'Source Han Serif CN', 'STSong', 'SimSun', 'Songti SC', serif;
  margin-top: 1.5rem;
}

.authorlist {
  margin-bottom: 3rem;
}

/* ---------- 作者头部 ---------- */
.author-head {
  display: flex;
  align-items: baseline;
  gap: 0.85rem;
}

.authorlink {
  font-family: var(--serif);
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  line-height: 1.5;
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: color 0.2s ease;
}

.authorlink:hover {
  color: var(--vp-c-brand-1);
}

.author-period {
  font-size: 0.78rem;
  line-height: 1.6;
  letter-spacing: 0.08em;
  color: var(--vp-c-brand-1);
  background: color-mix(in srgb, var(--vp-c-brand-1) 12%, transparent);
  border-radius: 999px;
  padding: 0.05rem 0.5rem;
  white-space: nowrap;
}

.poem-count {
  font-size: 0.85rem;
  letter-spacing: 0.1em;
  color: var(--vp-c-text-3);
  white-space: nowrap;
}

.authordesc {
  font-size: 0.92rem;
  line-height: 2.1;
  letter-spacing: 0.03em;
  white-space: pre-wrap;
  color: var(--vp-c-text-2);
  margin-top: 0.6rem;
  padding-left: 0.9rem;
  border-left: 2px solid var(--vp-c-brand-1);
}

/* ---------- 体裁分组 ---------- */
.charstylelist {
  margin-top: 1.5rem;
}

.charstyle {
  display: flex;
  align-items: baseline;
  gap: 0.6rem;
  margin-bottom: 0.5rem;
}

.charstyle-name {
  font-family: var(--serif);
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--vp-c-brand-1);
}

.charstyle-count {
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
}

/* ---------- 诗题目录式列表（双栏，自上而下阅读） ---------- */
.poemcols {
  columns: 2;
  column-gap: 2.5rem;
}

.poemtitle {
  break-inside: avoid;
  display: flex;
  align-items: baseline;
  gap: 0.6rem;
  padding: 0.35rem 0.4rem;
  border-bottom: 1px dashed var(--vp-c-divider);
  text-decoration: none;
  transition: color 0.15s ease;
}

.idx {
  font-size: 0.8rem;
  font-variant-numeric: tabular-nums;
  color: var(--vp-c-brand-1);
  min-width: 2.2em;
  text-align: right;
  flex-shrink: 0;
}

.t {
  font-family: var(--serif);
  font-size: 0.98rem;
  line-height: 1.9;
  letter-spacing: 0.05em;
  white-space: pre-wrap;
  color: var(--vp-c-text-1);
}

.poemtitle:hover .t {
  color: var(--vp-c-brand-1);
}

.firstline {
  margin-left: 0.15em;
  font-size: 0.82em;
  letter-spacing: 0.02em;
  color: var(--vp-c-text-3);
}

.poemtitle:hover .firstline {
  color: var(--vp-c-text-2);
}

@media (max-width: 640px) {
  .authorlink {
    font-size: 1.3rem;
  }

  .poemcols {
    columns: 1;
  }
}
</style>
