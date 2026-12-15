// @astrojs/tailwind は Astro 6 以降に対応していないため、PostCSS から Tailwind CSS 3 を読み込む
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
