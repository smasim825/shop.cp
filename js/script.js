function removePromobar(button){
    const promo=button.closest('.promo-banner');
    if (promo) {
        promo.remove();
    }
}
function toggleMenu() {
    const nav = document.getElementById('navLinks');
    nav.classList.toggle('open');
}
function toggleSearch() {
    const searchBar = document.getElementById('searchBar');
    const searchIcon = document.getElementById('mobileSearchIcon');

    // Toggle the classes
    searchBar.classList.toggle('open');
    searchIcon.classList.toggle('hidden');

    // Auto-focus the input if opening
    if (searchBar.classList.contains('open')) {
        searchBar.querySelector('input').focus();
    }
}
const container = document.querySelector('.rev-container');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

nextBtn.addEventListener('click', () => {
    container.scrollLeft += 420; 
});

prevBtn.addEventListener('click', () => {
    container.scrollLeft -= 420; 
});
function selectColor(element){
    const dots=document.querySelectorAll('.color-dot');
    dots.forEach(dot=>dot.classList.remove('active'));
    element.classList.add('active');
}
function openTab(evt, tabName) {
    const contents = document.getElementsByClassName("tab-content");
    for (let i = 0; i < contents.length; i++) {
        contents[i].style.display = "none"; 
        contents[i].classList.remove("active-content");
    }
    const links = document.getElementsByClassName("tab-link");
    for (let i = 0; i < links.length; i++) {
        links[i].classList.remove("active");
    }
    const target = document.getElementById(tabName);
    if (target) {
        target.style.display = "block"; 
        target.classList.add("active-content");
    }
    evt.currentTarget.classList.add("active");
}
function selectSize(element) {
    const buttons = document.querySelectorAll('.size-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');
}
function removeProduct(button){
    const productItem=button.closest('.product-item');
    if (productItem) {
        productItem.remove();
    }
    const remainingItems = document.querySelectorAll('.product-item');
    if (remainingItems.length === 0) {
        const leftBox = document.querySelector('.left-box');
        leftBox.innerHTML = 
        `<div style="text-align: center; padding: 60px 20px;">
                <h3 style="font-weight: 900; font-size: 24px;">YOUR CART IS EMPTY</h3>
                <p style="color: rgba(0,0,0,0.5); margin-bottom: 20px;">Add some items to get started!</p>
                <a href="index.html" style="background: #000; color: #fff; padding: 12px 35px; border-radius: 62px; text-decoration: none; display: inline-block;">Go to Shop</a>
            </div>`;
    }
}
