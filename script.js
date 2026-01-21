// elements
const HamMenu = document.querySelector("#ham-menu")
const menu = document.querySelector("#menu")
const sidebarLinks = document.querySelectorAll("#sidebar .sections > a")
const navLinks = document.querySelectorAll("#menu .sections > a")
const radios = document.querySelectorAll("div.borders")
const defaultOne = document.querySelector("div.borders.default") 
// HamMenu Effect
HamMenu.addEventListener("click", () => menu.classList.toggle("active"))

// Current section effect
window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = parseInt((winScroll / height) * 100);
    sidebarLinks.forEach(item => item.classList.remove("selected"))
    navLinks.forEach(item => item.classList.remove("selected"))
    if(0 <= scrolled && scrolled < 10) {
        sidebarLinks[0].classList.add('selected');
        navLinks[0].classList.add('selected')}
    else if (10 <= scrolled && scrolled < 20) {
        sidebarLinks[1].classList.add('selected');
        navLinks[1].classList.add('selected')}
    else if (20 <= scrolled && scrolled < 38) {
        sidebarLinks[2].classList.add('selected');
        navLinks[2].classList.add('selected')}
    else if (38 <= scrolled && scrolled < 60) {
        sidebarLinks[3].classList.add('selected');
        navLinks[3].classList.add('selected')}     
    else if (60 <= scrolled && scrolled < 80) {
        sidebarLinks[4].classList.add('selected');
        navLinks[4].classList.add('selected')}   
    else if (80 <= scrolled && scrolled < 90) {
        sidebarLinks[5].classList.add('selected');
        navLinks[5].classList.add('selected')}
    else if (scrolled >= 90) {
        sidebarLinks[6].classList.add('selected');
        navLinks[6].classList.add('selected')}       
});
// menu bug fix & toggle custom Radio input
window.addEventListener("resize", () => {
    if (window.innerWidth >= 991) menu.classList.remove("active");
    if (window.innerWidth < 769) {defaultOne.classList.add("selected"); document.querySelector(".hidden").classList.remove("selected")}
})
// radio effects
radios.forEach(item => {
    item.addEventListener("click", () => {
        defaultOne.classList.remove("default") /*uncheck default one*/
        radios.forEach(r => r.classList.remove("selected")); /*prevent multi selection*/
        item.classList.add("selected"); /*check*/
});});