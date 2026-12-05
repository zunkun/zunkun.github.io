<template>
  <div class="posts">
    <div v-for="group in groups" :key="group.year" class="yeargroup">
      <div class="yearhead">
        <span class="yearbar"></span>
        <span class="yeartext">{{ group.year }}</span>
        <span class="yearcount">{{ group.items.length }} 篇</span>
      </div>
      <a
        class="postitem"
        v-for="postInfo in group.items"
        :key="postInfo.link"
        :href="postInfo.link"
      >
        <span class="date">{{ postInfo.date }}</span>
        <span class="title">{{ postInfo.title }}</span>
        <span class="arrow">→</span>
      </a>
    </div>
    <div class="moreline" v-if="postList.hasMore">
      <div class="morebox" @click="onLoad">加载更多</div>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed } from 'vue';

const props = defineProps({
  list: Array,
});

const postList = reactive({
  post: 0,
  size: 10,
  hasMore: true,
});

function onLoad() {
  const total = props?.list?.length || 0;

  if (postList.post * postList.size < total) {
    postList.post += 1;
  }

  if (postList.post * postList.size >= total) {
    postList.hasMore = false;
  }
}

const visibleList = computed(() => {
  return props?.list?.slice(0, postList.post * postList.size) || [];
});

const groups = computed(() => {
  const map = new Map();
  for (const item of visibleList.value) {
    const year = item.year || String(item.date || '').slice(0, 4) || '未知';
    if (!map.has(year)) {
      map.set(year, []);
    }
    map.get(year).push(item);
  }
  return [...map.entries()].map(([year, items]) => ({ year, items }));
});

onLoad();
</script>

<style scoped lang="less">
.posts {
  margin-top: 16px;
}

.yeargroup {
  margin-bottom: 28px;
}

.yearhead {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;

  .yearbar {
    width: 4px;
    height: 18px;
    border-radius: 2px;
    background: var(--vp-c-brand-1);
  }

  .yeartext {
    font-size: 20px;
    font-weight: 600;
    color: var(--vp-c-text-1);
  }

  .yearcount {
    font-size: 12px;
    color: var(--vp-c-text-3);
  }
}

.postitem {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  text-decoration: none;
  transition: background-color 0.25s ease;

  .date {
    flex-shrink: 0;
    width: 86px;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 13px;
    color: var(--vp-c-text-3);
  }

  .title {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 16px;
    line-height: 24px;
    color: var(--vp-c-text-1);
    transition: color 0.25s ease;
  }

  .arrow {
    flex-shrink: 0;
    color: var(--vp-c-brand-1);
    opacity: 0;
    transform: translateX(-6px);
    transition: opacity 0.25s ease, transform 0.25s ease;
  }

  &:hover {
    background: var(--vp-c-bg-soft);

    .title {
      color: var(--vp-c-brand-1);
    }

    .arrow {
      opacity: 1;
      transform: translateX(0);
    }
  }
}

.moreline {
  margin-top: 12px;
  text-align: center;

  .morebox {
    display: inline-block;
    padding: 6px 32px;
    font-size: 14px;
    color: var(--vp-c-text-2);
    background: var(--vp-c-bg-soft);
    border: 1px solid var(--vp-c-divider);
    border-radius: 999px;
    cursor: pointer;
    transition: color 0.25s ease, border-color 0.25s ease;

    &:hover {
      color: var(--vp-c-brand-1);
      border-color: var(--vp-c-brand-1);
    }
  }
}
</style>
