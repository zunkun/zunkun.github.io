<template>
  <div class="poemlists">
    <div class="poem-main">
    <div v-for="group in groups" :key="group.key">
      <div class="group" :id="`G${group.key}`" v-if="group.type === 'collection'">
        <div class="collection-row">
          <span class="rule" aria-hidden="true"></span>
          <a :href="`#G${group.key}`" class="collection">{{ group.collection }}</a>
          <span class="rule" aria-hidden="true"></span>
        </div>
        <div class="collectiondesc" v-if="group.collectiondesc">{{ group.collectiondesc }}</div>

        <div v-for="poem in group.list" :key="poem.key" class="grouppoems">
          <div class="poem" :id="`${poem.uid}`">
            <span class="poemindex">{{ poem.poemindex }}</span>
            <div class="poem-head">
              <a :href="`#${poem.uid}`" class="title-link">
                <span v-if="poem.collection" class="poem-collection">{{ poem.collection }}</span>
                <span class="poem-title">{{ poem.title }}</span>
              </a>
              <a :href="`author.html#${poem.author}`" class="authorlink">{{ poem.author }}</a>
            </div>
            <div class="titledesc" v-if="poem.titledesc">{{ poem.titledesc }}</div>
            <div class="content">{{ poem.content }}</div>
          </div>
        </div>
      </div>

      <div class="poem solo" :id="`${group.uid}`" v-if="group.type === 'poem'">
        <span class="poemindex">{{ group.poemindex }}</span>
        <div class="poem-head">
          <a :href="`#${group.uid}`" class="title-link">
            <span class="poem-title">{{ group.title }}</span>
          </a>
          <a :href="`author.html#${group.author}`" class="authorlink">{{ group.author }}</a>
        </div>
        <div class="titledesc" v-if="group.titledesc">{{ group.titledesc }}</div>
        <div class="content">{{ group.content }}</div>
      </div>
    </div>
    </div>

    <aside class="poem-sidebar" aria-label="本卷诗歌目录">
      <div class="poem-sidebar-inner">
        <div class="poem-sidebar-title">本卷诗歌</div>
        <nav>
          <a
            v-for="item in sidebarItems"
            :key="item.uid"
            :href="`#${item.uid}`"
            class="poem-sidebar-link"
            :title="item.title"
          >
            <span class="poem-sidebar-index">{{ item.poemindex }}</span>
            <span class="poem-sidebar-text">{{ item.title }}</span>
          </a>
        </nav>
      </div>
    </aside>

    <BackTop />
  </div>
</template>

<script setup>
import { computed, reactive } from 'vue';
import BackTop from './BackTop.vue';

const props = defineProps({
  list: Array,
  authorMap: Object,
});

const groups = reactive([]);

let collectionGroup = null;

props?.list?.forEach(poem => {
  if (poem.collection) {
    if (!collectionGroup) {
      collectionGroup = {
        type: 'collection',
        key: poem.collection,
        collection: poem.collection,
        collectiondesc: poem.collectiondesc,
        list: [],
      };

      groups.push(collectionGroup);
    }

    poem.type = 'poem';
    poem.key = poem.uid;
    poem.collectionnum = collectionGroup.list.length + 1;
    collectionGroup.list.push(poem);
  } else {
    if (collectionGroup) {
      collectionGroup = null;
    }

    poem.type = 'poem';
    poem.key = poem.uid;
    groups.push(poem);
  }
});

const sidebarItems = computed(() => {
  const items = [];
  groups.forEach(group => {
    if (group.type === 'collection') {
      group.list.forEach(poem => {
        items.push({ uid: poem.uid, poemindex: poem.poemindex, title: poem.title });
      });
    } else {
      items.push({ uid: group.uid, poemindex: group.poemindex, title: group.title });
    }
  });
  return items;
});
</script>

<style scoped lang="less">
.poemlists {
  --serif: 'Noto Serif SC', 'Source Han Serif SC', 'Source Han Serif CN', 'STSong', 'SimSun', 'Songti SC', serif;
  --poem-title-color: #1f2328;
  position: relative;
  margin-top: 1rem;
}

:global(html.dark) .poemlists {
  --poem-title-color: #f2f3f5;
}

.poem-sidebar {
  display: none;
}

/* ---------- 组诗（乐府等）标题 ---------- */
.collection-row {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  margin: 2.5rem 0 0.5rem;
}

.rule {
  flex: 1;
  height: 1px;
  background: linear-gradient(to right, transparent, var(--vp-c-divider) 20%, var(--vp-c-divider) 80%, transparent);
}

.collection {
  font-family: var(--serif);
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: 0.25em;
  color: var(--vp-c-text-1);
  text-decoration: none;
  white-space: nowrap;
}

.collection:hover {
  color: var(--vp-c-brand-1);
}

.collectiondesc {
  font-size: 0.88rem;
  line-height: 1.9;
  text-align: center;
  color: var(--vp-c-text-3);
  margin-bottom: 1rem;
}

/* ---------- 单首诗：文章式排版 ---------- */
.poem {
  display: grid;
  grid-template-columns: 2.2rem minmax(0, 1fr);
  column-gap: 0.9rem;
  row-gap: 0.55rem;
  text-align: left;
  padding: 1.5rem 0.25rem;
  border-top: 1px dashed var(--vp-c-divider);
  scroll-margin-top: calc(var(--vp-nav-height) + 1rem);
}

.poemlists > div:first-child > .poem:first-child {
  border-top: none;
  padding-top: 0.75rem;
}

.poemindex {
  grid-column: 1;
  grid-row: 1;
  align-self: stretch;
  justify-self: end;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  color: var(--vp-c-text-3);
  font-size: 0.78rem;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.05em;
  line-height: 1;
}

.poem-head {
  grid-column: 2;
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.35rem 0.85rem;
}

.title-link {
  text-decoration: none;
}

.poem-collection {
  font-size: 0.85rem;
  letter-spacing: 0.15em;
  color: var(--vp-c-text-3);
  margin-right: 0.5rem;
}

.poem-title {
  font-family: var(--serif);
  font-size: 1.24rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  line-height: 1.6;
  color: var(--poem-title-color);
}

.authorlink {
  font-size: 0.82rem;
  letter-spacing: 0.1em;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.authorlink::before {
  content: '〔';
  color: color-mix(in srgb, var(--vp-c-brand-1) 45%, transparent);
}

.authorlink::after {
  content: '〕';
  color: color-mix(in srgb, var(--vp-c-brand-1) 45%, transparent);
}

.authorlink:hover {
  color: var(--vp-c-brand-2);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.titledesc {
  grid-column: 2;
  max-width: 42em;
  margin-top: 0.1rem;
  padding: 0.15rem 0 0.15rem 0.85rem;
  border-left: 2px solid color-mix(in srgb, var(--vp-c-brand-1) 35%, transparent);
  font-size: 0.88rem;
  line-height: 1.9;
  color: var(--vp-c-text-3);
}

.content {
  grid-column: 2;
  max-width: 46em;
  margin-top: 0.25rem;
  font-family: var(--serif);
  font-size: 1.06rem;
  line-height: 2.3;
  letter-spacing: 0.08em;
  white-space: pre-wrap;
  color: var(--vp-c-text-1);
}

/* ---------- 右侧诗歌目录 ---------- */
@media (min-width: 1200px) {
  .poemlists {
    display: grid;
    grid-template-columns: minmax(0, 48rem) 12.5rem;
    justify-content: center;
    gap: 2.5rem;
    align-items: stretch;
  }

  .poem-sidebar {
    display: block;
    align-self: stretch;
    border-left: 1px solid var(--vp-c-divider);
  }

  .poem-sidebar-inner {
    position: sticky;
    top: calc(var(--vp-nav-height) + 1.5rem);
    max-height: calc(100vh - var(--vp-nav-height) - 3rem);
    overflow-y: auto;
    padding: 0.25rem 0 0.5rem 0.9rem;
    scrollbar-width: thin;
  }
}

.poem-sidebar-title {
  margin-bottom: 0.65rem;
  font-size: 0.76rem;
  letter-spacing: 0.2em;
  color: var(--vp-c-text-3);
}

.poem-sidebar nav {
  display: flex;
  flex-direction: column;
}

.poem-sidebar-link {
  display: flex;
  gap: 0.45rem;
  padding: 0.28rem 0.4rem;
  border-radius: 4px;
  font-size: 0.8rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
  text-decoration: none;
}

.poem-sidebar-link:hover {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-bg-soft);
}

.poem-sidebar-index {
  flex-shrink: 0;
  min-width: 1.6em;
  text-align: right;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}

.poem-sidebar-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ---------- 锚点定位高亮 ---------- */
.poem:target .poemindex {
  color: var(--vp-c-brand-1);
}

.poem:target .poem-title {
  color: var(--poem-title-color);
  text-decoration: underline;
  text-decoration-color: var(--vp-c-brand-1);
  text-decoration-thickness: 2px;
  text-underline-offset: 0.28em;
}

/* ---------- 移动端 ---------- */
@media (max-width: 640px) {
  .poem {
    grid-template-columns: 1.8rem minmax(0, 1fr);
    column-gap: 0.6rem;
    padding: 1.2rem 0.1rem;
  }

  .poemindex {
    font-size: 0.72rem;
  }

  .poem-title {
    font-size: 1.12rem;
  }

  .content {
    font-size: 1rem;
    line-height: 2.15;
  }

  .titledesc {
    padding-left: 0.7rem;
  }
}
</style>
