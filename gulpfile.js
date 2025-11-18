const { src, dest,watch, parallel, series }  = require('gulp');

const scss = require('gulp-sass')(require('sass'));
const concat = require('gulp-concat');
const uglify = require('gulp-uglify-es').default;
const browserSync = require('browser-sync').create();

const postcss = require('gulp-postcss');
const autoprefixer = require('autoprefixer');
const clean = require('gulp-clean');
const imagemin = require('gulp-imagemin');
const newer = require('gulp-newer');
const svgSprite = require('gulp-svg-sprite');


const swiperJsPath = 'node_modules/swiper/swiper-bundle.min.js';
const swiperCssPath = 'node_modules/swiper/swiper-bundle.min.css';



function optimizeImages(){
    return src(['app/images/src/*.*','!app/images/src/*.svg'])
    .pipe(newer('dist/images'))
    .pipe(imagemin())
    .pipe(dest('dist/images'))}
    

function sprites(){
return src('app/images/src/*.svg')
.pipe(svgSprite({
mode:{
    stack:{
        sprite:'../sprite.svg',
        example:true
    }
}
}))
.pipe(dest('dist/images/dist'));
}


function scripts(){
    return src([
        swiperJsPath, // Добавьте Swiper первым в список
        'app/js/main.js' // Ваш основной скрипт
    ])
    .pipe(concat('main.min.js'))
    .pipe(uglify())
    .pipe(dest('app/js'))
    .pipe(browserSync.stream());
}



function styles(){
    return src('app/scss/style.scss')
        .pipe(postcss([autoprefixer(autoprefixerConfig)]))
        .pipe(concat('style.min.css'))
        .pipe(scss({ outputStyle: 'compressed' }))
        .pipe(dest('app/css'))
        .pipe(browserSync.stream());
}


const autoprefixerConfig = {
  overrideBrowserslist: [
    'last 2 versions' ],
  grid: true // поддержка CSS Grid
};





function watching(){
    browserSync.init({
    server:{
        baseDir:"app/"
    }
})
    watch(['app/scss/style.scss'], styles)
    watch(['app/images/src/*'], optimizeImages)
    watch(['app/js/main.js'], scripts)
    watch(['app/*.html']).on('change', browserSync.reload);
}


function cleanDist(){
    return src('dist')
    .pipe(clean())
}

function building (){
    return src([
        'app/css/style.min.css',
        'app/js/main.min.js',
        'app/**/*.html'
    ],{ base: 'app'}) // Копируем HTML, CSS, JS сохраняя структуру относительно 'app'
    .pipe(dest('dist'))
}




exports.styles = styles;
exports.optimize = optimizeImages;
exports.sprites = sprites;
                                                                                                                                
exports.scripts = scripts;
exports.watching = watching;

exports.build = series(cleanDist, optimizeImages, building);
exports.default = parallel(styles, scripts, watching);





