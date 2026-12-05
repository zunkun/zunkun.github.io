<template>
  <div class="poemlists">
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
</template>

<script setup>
import { reactive } from 'vue';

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
</script>

<style scoped lang="less">
.poemlists {
  --serif: 'Noto Serif SC', 'Source Han Serif SC', 'Source Han Serif CN', 'STSong', 'SimSun', 'Songti SC', serif;
  margin-top: 1rem;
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

/* ---------- 单首诗：左对齐排版 ---------- */
.poem {
  text-align: left;
  padding: 1.5rem 0.25rem 1.4rem;
  border-bottom: 1px dashed var(--vp-c-divider);
}

.poemlists > div:last-child .poem:last-child {
  border-bottom: none;
}

.poemindex {
  display: inline-block;
  font-size: 0.8rem;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.1em;
  color: var(--vp-c-text-3);
  margin-right: 0.6rem;
}

.poem-head {
  display: inline-flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.35rem 0.9rem;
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
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  line-height: 1.6;
  color: var(--vp-c-text-1);
}

.title-link:hover .poem-title {
  color: var(--vp-c-brand-1);
}

.authorlink {
  font-size: 0.88rem;
  letter-spacing: 0.15em;
  color: var(--vp-c-text-2);
  text-decoration: none;
}

.authorlink::before {
  content: '〔';
  color: var(--vp-c-text-3);
}

.authorlink::after {
  content: '〕';
  color: var(--vp-c-text-3);
}

.authorlink:hover {
  color: var(--vp-c-brand-1);
}

.titledesc {
  font-size: 0.88rem;
  line-height: 1.9;
  color: var(--vp-c-text-3);
  margin-top: 0.55rem;
  max-width: 42em;
}

.content {
  font-family: var(--serif);
  font-size: 1.08rem;
  line-height: 2.4;
  letter-spacing: 0.08em;
  white-space: pre-wrap;
  color: var(--vp-c-text-1);
  margin-top: 0.9rem;
}

/* ---------- 锚点定位高亮 ---------- */
.poem:target .poem-title {
  color: var(--vp-c-brand-1);
}

/* ---------- 移动端 ---------- */
@media (max-width: 640px) {
  .poem-title {
    font-size: 1.15rem;
  }

  .content {
    font-size: 1.02rem;
    line-height: 2.2;
  }
}
</style>
