
// const Swiper = require('swiper/swiper-bundle'); // Эту строку нужно удалить или закомментировать

document.addEventListener('DOMContentLoaded', function () {
    // Класс Swiper теперь доступен, так как он загружен Gulp'ом как глобальная переменная
    const swiper = new Swiper('.swiper', {
        // Опциональные параметры
        direction: 'horizontal', // или 'vertical'
        loop: true, // Зацикливание слайдера

        // Если нужна пагинация
        pagination: {
            el: '.swiper-pagination',
            clickable: true, // Делает точки кликабельными
        },
        
        // Навигация была пропущена в вашем коде, я добавил её для примера
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });
});





