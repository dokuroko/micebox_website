// header-footer.js - 鼠鼠盒子 MICEBOX 共用頁首與頁尾元件

const sharedStyles = `
/* ---------------- 全局平滑滾動與錨點位移 ---------------- */
html {
    scroll-behavior: smooth;
}

section[id], div[id] {
    scroll-margin-top: 100px;
}

/* ---------------- 共用頁首樣式 (Header) ---------------- */
site-header {
    display: block;
}

.navbar {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 1000;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 32px 320px; /* 頁首留白 */
    box-sizing: border-box;
    background-color: rgba(0, 0, 0, 0); /* 預設透明 */
    transition: background-color 0.3s ease;
}

.navbar .logo a {
    display: inline-block;
}

.navbar .logo img {
    width: 50%;
    height: auto;
    display: block;
}

.navbar .main-nav {
    display: flex;
    align-items: center;
}

.navbar .main-nav ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
}

.navbar .main-nav li {
    margin-left: 8px;
}

.navbar .main-nav li a {
    text-decoration: none;
    color: #946A61;
    font-weight: 700;
    padding: 8px 12px;
    font-size: 18px;
    border-radius: 4px;
    transition: background-color 0.3s ease;
}

.navbar .main-nav li a:hover {
    background-color: rgba(255, 255, 255, 0.3);
}

.navbar .header-icons {
    display: flex;
    margin-left: 24px;
}

.navbar .header-icons a {
    display: block;
    width: 32px;
    height: 32px;
    margin-left: 4px;
}

.navbar .header-icons img {
    width: 100%;
    height: 100%;
}

/* ---------------- 共用頁尾樣式 (Footer) ---------------- */
site-footer {
    display: block;
    width: 100%;
}

footer {
    width: 100%;
    text-align: center;
    padding: 20px 0;
    background-color: #333333;
    color: #ffffff;
    position: relative;
    z-index: 100;
}

footer p {
    margin: 0;
    font-size: 0.9em;
}

/* ---------------- 響應式適配 (RWD) ---------------- */
@media (max-width: 1200px) {
    .navbar {
        padding: 32px 40px;
    }
}

@media (max-width: 768px) {
    .navbar {
        padding: 20px 20px;
    }
    .navbar .logo img {
        width: 60%;
    }
    .navbar .main-nav li a {
        font-size: 15px;
        padding: 6px 8px;
    }
}
`;

// 將共用樣式自動注入到頁面中
const sharedStyleElement = document.createElement('style');
sharedStyleElement.id = 'micebox-shared-header-footer-style';
sharedStyleElement.textContent = sharedStyles;
document.head.appendChild(sharedStyleElement);

// 1. 定義共用頁首元件 <site-header>
class SiteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <header class="navbar">
            <div class="logo"><a href="index.html"><img src="images/logo.png" alt="Brand Logo"></a></div>
            <nav class="main-nav">
                <ul>
                    <li><a href="index.html">TOP</a></li>
                    <li><a href="index.html#character-intro">CHARACTER</a></li>
                    <li><a href="work.html">WORKS</a></li>
                    <li><a href="work.html#collab">CONTACT</a></li>
                </ul>
                <div class="header-icons">
                    <a href="#" aria-label="Instagram"><img src="images/icon_ig.svg" alt="Instagram"></a>
                    <a href="#" aria-label="Facebook"><img src="images/icon_fb.svg" alt="Facebook"></a>
                </div>
            </nav>
        </header>
        `;
    }
}

// 2. 定義共用頁尾元件 <site-footer>
class SiteFooter extends HTMLElement {
    connectedCallback() {
        const currentYear = new Date().getFullYear();
        this.innerHTML = `
        <footer>
            <p class="copyright">© Copyright 鼠鼠盒子 MICEBOX ${currentYear}</p>
        </footer>
        `;
    }
}

// 註冊 Custom Elements
customElements.define('site-header', SiteHeader);
customElements.define('site-footer', SiteFooter);
