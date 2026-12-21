addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.header')
    window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        header.classList.add('active');
    } else {
        header.classList.remove('active');
    }})

    const burgerButtonEl = document.querySelector('.header__burger')
    const menu = document.querySelector('.menu__list');
    
    burgerButtonEl.addEventListener('click', () => {
        menu.classList.toggle('actionMenu')
        burgerButtonEl.classList.toggle('actionButton')
    })
})