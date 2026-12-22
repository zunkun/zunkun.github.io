<template>
  <div class="linepage">
    <table>
      <thead>
        <tr>
          <th>行号</th>
          <th>类型</th>
          <th>内容</th>
        </tr>
      </thead>
      <tbody>
        <tr class="line" v-for="(line, index) in props.list" :key="line.id">
          <td class="linenum">
            <a :id="line.uid" :href="`#${line.uid}`">{{ index + 1 }}</a>
          </td>
          <td :class="`type linetype-${line.linetype}`">
            <span class="badge">{{ line.type }}</span>
          </td>
          <td class="content">{{ line.content }}</td>
        </tr>
      </tbody>
    </table>
    <BackTop />
  </div>
</template>

<script setup>
import BackTop from './BackTop.vue';

const props = defineProps({
  list: Array,
});
</script>

<style scoped lang="less">
.linepage {
  --serif: 'Noto Serif SC', 'Source Han Serif SC', 'Source Han Serif CN', 'STSong', 'SimSun', 'Songti SC', serif;
  margin-top: 1.5rem;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-family: var(--serif);
}

thead th {
  position: sticky;
  top: 0;
  z-index: 1;
  background: var(--vp-c-bg-soft);
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.25em;
  color: var(--vp-c-text-2);
  text-align: left;
  padding: 0.65rem 1rem;
  border-bottom: 2px solid var(--vp-c-brand-1);
}

tbody tr {
  border-bottom: 1px solid var(--vp-c-divider);
  transition: background-color 0.15s ease;
}

tbody tr:hover {
  background: var(--vp-c-bg-soft);
}

tbody tr:target {
  background: var(--vp-c-brand-soft);
}

.linenum {
  width: 4.5rem;
  vertical-align: top;
  padding: 0.55rem 0.5rem 0.55rem 1rem;
}

.linenum a {
  font-size: 0.82rem;
  font-variant-numeric: tabular-nums;
  color: var(--vp-c-text-3);
  text-decoration: none;
}

.linenum a:hover {
  color: var(--vp-c-brand-1);
}

.type {
  width: 6.5rem;
  vertical-align: top;
  padding: 0.45rem 0.5rem;
}

.badge {
  display: inline-block;
  font-size: 0.78rem;
  letter-spacing: 0.1em;
  color: var(--line-c, var(--vp-c-text-2));
  background: color-mix(in srgb, var(--line-c, var(--vp-c-text-2)) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--line-c, var(--vp-c-text-2)) 30%, transparent);
  border-radius: 4px;
  padding: 0.1rem 0.6rem;
  line-height: 1.6;
  white-space: nowrap;
}

.content {
  vertical-align: top;
  padding: 0.55rem 1rem 0.55rem 0.5rem;
  font-size: 1.02rem;
  line-height: 2.1;
  letter-spacing: 0.05em;
  white-space: pre-wrap;
  color: var(--vp-c-text-1);
}

/* 各行类型的配色（兼顾明暗模式的中等亮度色） */
.linetype-bookdesc {
  --line-c: #6e93a8;
}

.linetype-author {
  --line-c: #9d7bd8;
}

.linetype-authordesc {
  --line-c: #b98bc4;
}

.linetype-charstyle {
  --line-c: #d99a45;
}

.linetype-title {
  --line-c: #3fa578;
}

.linetype-titledesc {
  --line-c: #5ea57a;
}

.linetype-content {
  --line-c: #5a92c9;
}

.linetype-contentgroup {
  --line-c: #d9695f;
}

@media (max-width: 640px) {
  .linenum {
    width: 3rem;
    padding-left: 0.5rem;
  }

  .type {
    width: 5rem;
  }

  .content {
    font-size: 0.95rem;
    line-height: 1.9;
  }
}
</style>
