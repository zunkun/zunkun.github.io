import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// docs 根目录（config 位于 docs/.vitepress/config）
const docsRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

// 这些目录不属于站点路由（构建产物、主题、静态资源）
const IGNORE = /^(\.vitepress|dist|node_modules|public)[\\/]/;

// 主站真正拥有的「一级路径」= 所有 Markdown 页面所属的顶层目录。
// 例如 docs/posts/index.md -> posts；顶层文件（如 index.md）没有目录段，忽略。
// 其余一级路径（如另一仓库的 GitHub Pages）都不属于主站。
const segments = Array.from(
  new Set(
    fs
      .readdirSync(docsRoot, { recursive: true, withFileTypes: true })
      .filter(entry => entry.isFile() && entry.name.endsWith('.md'))
      .map(entry => path.relative(docsRoot, path.join(entry.parentPath ?? entry.path, entry.name)))
      .filter(rel => !IGNORE.test(rel) && rel.includes(path.sep))
      .map(rel => rel.split(path.sep)[0]),
  ),
).sort();

export default segments;
