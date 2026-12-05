<template>
  <div class="qtsl-home">
    <!-- Hero -->
    <section class="hero">
      <p class="eyebrow">御定全唐詩錄 · 清康熙四十五年武英殿刊本</p>
      <h1 class="hero-title">全唐詩錄</h1>
      <p class="hero-sub">集唐一代之詩，依人繫篇，分為一百卷 —— 逐卷整理、標點與數據化</p>
      <div class="hero-stats">
        <div class="stat">
          <span class="stat-num">{{ totalChapters }}</span>
          <span class="stat-label">卷</span>
        </div>
        <div class="stat">
          <span class="stat-num">{{ totalPoems }}</span>
          <span class="stat-label">首詩</span>
        </div>
        <div class="stat">
          <span class="stat-num">100<span class="pct">%</span></span>
          <span class="stat-label">OCR 識別</span>
        </div>
        <div class="stat">
          <span class="stat-num">持續</span>
          <span class="stat-label">校對中</span>
        </div>
      </div>
      <div class="hero-actions">
        <a class="btn-primary" href="/qtsl/read/chapter1/poem">開始閱讀</a>
        <a class="btn-ghost" href="/qtsl/statistics/">數據總覽</a>
      </div>
    </section>

    <!-- 项目说明卡片 -->
    <section class="intro">
      <div class="intro-card">
        <h3>數據來源</h3>
        <p>
          <a href="https://zh.wikisource.org/wiki/%E5%BE%A1%E5%AE%9A%E5%85%A8%E5%94%90%E8%A9%A9%E9%8C%84_(%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC)" target="_blank" rel="noopener">維基文庫 · 御定全唐詩錄（四庫全書本）</a>
        </p>
      </div>
      <div class="intro-card">
        <h3>維護計劃</h3>
        <ul>
          <li>數據拆分：按卷、行、詩人等維度拆分</li>
          <li>古籍 OCR 文字識別</li>
          <li>逐卷人工校對</li>
        </ul>
      </div>
      <div class="intro-card">
        <h3>參考</h3>
        <ul>
          <li>御定全唐詩錄清康熙四十五年武英殿刊本</li>
          <li>國圖 · 全唐詩分析系統</li>
          <li><a href="https://github.com/chinese-poetry/chinese-poetry" target="_blank" rel="noopener">Chinese-Poetry</a></li>
        </ul>
      </div>
    </section>

    <!-- 分卷目录 -->
    <section class="chapters">
      <div class="section-head">
        <h2 class="section-title">分 卷 目 錄</h2>
        <p class="section-desc">點擊任意一卷，進入該卷詩歌列表</p>
      </div>
      <div class="chapter-grid">
        <a
          v-for="(c, i) in chapters"
          :key="i"
          class="chapter-card"
          :href="`/qtsl/read/chapter${i + 1}/poem`"
        >
          <span class="chapter-no">{{ String(i + 1).padStart(2, '0') }}</span>
          <span class="chapter-name">{{ c.name }}</span>
          <span class="chapter-count">{{ c.count }} 首</span>
        </a>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const numerals = [
  '一', '二', '三', '四', '五', '六', '七', '八', '九', '十',
  '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
  '二十一', '二十二', '二十三', '二十四', '二十五', '二十六', '二十七', '二十八', '二十九', '三十',
  '三十一', '三十二', '三十三', '三十四', '三十五', '三十六', '三十七', '三十八', '三十九', '四十',
  '四十一', '四十二', '四十三', '四十四', '四十五', '四十六', '四十七', '四十八', '四十九', '五十',
  '五十一', '五十二', '五十三', '五十四', '五十五', '五十六', '五十七', '五十八', '五十九', '六十',
  '六十一', '六十二', '六十三', '六十四', '六十五', '六十六', '六十七', '六十八', '六十九', '七十',
  '七十一', '七十二', '七十三', '七十四', '七十五', '七十六', '七十七', '七十八', '七十九', '八十',
  '八十一', '八十二', '八十三', '八十四', '八十五', '八十六', '八十七', '八十八', '八十九', '九十',
  '九十一', '九十二', '九十三', '九十四', '九十五', '九十六', '九十七', '九十八', '九十九', '一百',
];

const counts = [
  119, 79, 66, 78, 91, 120, 53, 91, 88, 56,
  122, 101, 161, 124, 135, 126, 107, 113, 81, 92,
  109, 67, 164, 48, 90, 48, 60, 44, 171, 179,
  51, 91, 125, 138, 105, 113, 87, 59, 115, 126,
  131, 134, 110, 105, 93, 35, 47, 22, 72, 120,
  101, 83, 71, 143, 89, 177, 101, 43, 46, 67,
  53, 34, 122, 103, 117, 20, 81, 75, 94, 119,
  136, 167, 37, 89, 28, 76, 154, 48, 81, 101,
  82, 112, 152, 95, 62, 78, 49, 108, 109, 106,
  121, 115, 125, 173, 129, 52, 94, 169, 181, 74,
];

const chapters = numerals.map((n, i) => ({ name: `卷${n}`, count: counts[i] }));
const totalChapters = chapters.length;
const totalPoems = computed(() => counts.reduce((a, b) => a + b, 0));
</script>

<style scoped>
.qtsl-home {
  --serif: 'Noto Serif SC', 'Source Han Serif SC', 'Source Han Serif CN', 'STSong', 'SimSun', 'Songti SC', serif;
  max-width: 1080px;
  margin: 0 auto;
}

/* ---------- Hero ---------- */
.hero {
  text-align: center;
  padding: 3.5rem 1rem 3rem;
  border-radius: 16px;
  background:
    radial-gradient(ellipse 60% 80% at 50% 0%, var(--vp-c-brand-soft), transparent),
    linear-gradient(180deg, transparent 60%, var(--vp-c-bg-soft));
  margin-bottom: 2.5rem;
}

.eyebrow {
  font-family: var(--serif);
  font-size: 0.9rem;
  letter-spacing: 0.35em;
  color: var(--vp-c-text-3);
  margin-bottom: 1.2rem;
}

.hero-title {
  font-family: var(--serif);
  font-size: 4rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  line-height: 1.2;
  color: var(--vp-c-text-1);
  margin: 0 0 1rem;
}

.hero-sub {
  font-family: var(--serif);
  font-size: 1.1rem;
  line-height: 1.9;
  color: var(--vp-c-text-2);
  max-width: 34em;
  margin: 0 auto 2.2rem;
}

.hero-stats {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 2.5rem;
  margin-bottom: 2.2rem;
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
}

.stat-num {
  font-family: var(--serif);
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

.stat-num .pct {
  font-size: 1rem;
  margin-left: 2px;
}

.stat-label {
  font-size: 0.85rem;
  letter-spacing: 0.15em;
  color: var(--vp-c-text-3);
}

.hero-actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.btn-primary,
.btn-ghost {
  display: inline-block;
  padding: 0.55rem 1.8rem;
  border-radius: 999px;
  font-family: var(--serif);
  font-size: 1rem;
  letter-spacing: 0.2em;
  text-decoration: none;
  transition: all 0.25s;
}

.btn-primary {
  background: var(--vp-c-brand-1);
  color: #fff;
  border: 1px solid var(--vp-c-brand-1);
}

.btn-primary:hover {
  background: var(--vp-c-brand-2);
  border-color: var(--vp-c-brand-2);
  color: #fff;
  transform: translateY(-2px);
}

.btn-ghost {
  color: var(--vp-c-brand-1);
  border: 1px solid var(--vp-c-brand-1);
}

.btn-ghost:hover {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

/* ---------- 介绍卡片 ---------- */
.intro {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.25rem;
  margin-bottom: 3rem;
}

.intro-card {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 1.4rem 1.5rem;
}

.intro-card h3 {
  font-family: var(--serif);
  font-size: 1.05rem;
  letter-spacing: 0.3em;
  color: var(--vp-c-brand-1);
  margin: 0 0 0.8rem;
}

.intro-card p,
.intro-card li {
  font-size: 0.92rem;
  line-height: 1.9;
  color: var(--vp-c-text-2);
}

.intro-card ul {
  margin: 0;
  padding-left: 1.1em;
  list-style: disc;
}

/* ---------- 分卷目录 ---------- */
.section-head {
  text-align: center;
  margin-bottom: 1.8rem;
}

.section-title {
  font-family: var(--serif);
  font-size: 1.6rem;
  font-weight: 700;
  letter-spacing: 0.25em;
  color: var(--vp-c-text-1);
  margin: 0 0 0.5rem;
}

.section-desc {
  font-size: 0.9rem;
  color: var(--vp-c-text-3);
  margin: 0;
}

.chapter-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 0.9rem;
}

.chapter-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.1rem 0.5rem 0.9rem;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  text-decoration: none;
  transition: all 0.2s ease;
  position: relative;
}

.chapter-card:hover {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 6px 18px rgba(5, 150, 105, 0.12);
  transform: translateY(-3px);
}

.chapter-no {
  font-size: 0.72rem;
  color: var(--vp-c-text-3);
  letter-spacing: 0.1em;
  margin-bottom: 0.25rem;
}

.chapter-name {
  font-family: var(--serif);
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--vp-c-text-1);
  margin-bottom: 0.4rem;
}

.chapter-count {
  font-size: 0.8rem;
  color: var(--vp-c-brand-1);
}

/* ---------- 移动端 ---------- */
@media (max-width: 640px) {
  .hero {
    padding: 2.5rem 0.75rem 2.25rem;
  }

  .hero-title {
    font-size: 2.6rem;
  }

  .hero-stats {
    gap: 1.5rem;
  }

  .stat-num {
    font-size: 1.4rem;
  }

  .chapter-grid {
    grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
    gap: 0.6rem;
  }

  .chapter-name {
    font-size: 1.05rem;
  }
}
</style>
