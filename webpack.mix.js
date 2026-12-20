const mix = require('laravel-mix')

mix.setPublicPath('web/assets')
  .js('src/js/app.js', 'js')
  .postCss('src/css/app.css', 'css', [require('tailwindcss')])

mix.browserSync({
    proxy: process.env.SITE_URL,
    port: 3000,
    open: false,
    notify: false,
    ui: false,
    files: ["web/assets/**/*.*", "templates/**/*.twig"],
});
