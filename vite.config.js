import { defineConfig } from 'vite';
import { resolve, relative, sep } from 'node:path';
import { readFileSync, readdirSync } from 'node:fs';

const root = process.cwd();
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
const SKIP_DIRS = new Set(['node_modules', 'dist', 'docs', 'scripts', 'src', '.git', '.github', 'public']);

/** 收集所有由生成器产出的 HTML，作为多页面构建入口 */
function collectHtmlEntries(dir, acc = {}) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name) || entry.name.startsWith('.')) continue;
      collectHtmlEntries(resolve(dir, entry.name), acc);
    } else if (entry.name.endsWith('.html')) {
      const full = resolve(dir, entry.name);
      const rel = relative(root, full).split(sep).join('/').replace(/\.html$/, '');
      acc[rel === 'index' ? 'index' : rel] = full;
    }
  }
  return acc;
}

export default defineConfig(({ command, isPreview }) => {
  // build 与 preview 都使用子路径 base，dev 用根路径
  const useBase = command === 'build' || isPreview;
  const base = useBase ? process.env.BASE_PATH || '/sciencewonder/' : '/';
  return {
    base,
    publicDir: 'public',
    server: { port: 5173, open: false },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      assetsInlineLimit: 2048,
      cssCodeSplit: false,
      rollupOptions: {
        input: collectHtmlEntries(root),
        output: {
          entryFileNames: 'assets/js/[name]-[hash].js',
          chunkFileNames: 'assets/js/[name]-[hash].js',
          assetFileNames: (info) => {
            const name = info.names?.[0] || info.name || '';
            if (/\.css$/i.test(name)) return 'assets/css/[name]-[hash][extname]';
            if (/\.(woff2?|ttf|otf)$/i.test(name)) return 'assets/fonts/[name]-[hash][extname]';
            if (/\.(png|jpe?g|webp|avif|gif|svg)$/i.test(name)) return 'assets/img/[name]-[hash][extname]';
            return 'assets/[name]-[hash][extname]';
          },
        },
      },
    },
    define: {
      __APP_VERSION__: JSON.stringify(pkg.version),
    },
  };
});