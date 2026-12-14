// header-footer.js - 鼠鼠盒子 MICEBOX 共用頁首與頁尾元件

// ============================================================
//  對外連結設定（上線前請替換成實際網址！）
// 這裡改一處，全站的頁首 icon 與頁尾連結會一起更新。
// ============================================================
const SITE_LINKS = {
    shopee: 'https://tw.shp.ee/2MutSchB',
    instagram: 'https://www.instagram.com/micebox_studio',
    facebook: 'https://www.facebook.com/micebox.studio',
    line: 'https://lin.ee/sNIYFxQ',
    // LINE 貼圖小舖（創作者頁面，實際上架網址，非佔位字串）
    lineSticker: 'https://store.line.me/stickershop/author/874118/zh-Hant',
    email: 'micebox.studio@gmail.com'
};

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
    padding: clamp(16px, 2vw, 24px) clamp(20px, 4vw, 80px); /* 響應式優雅留白 */
    box-sizing: border-box;
    background-color: rgba(255, 255, 255, 0); /* 預設透明 */
    transition: background-color 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                backdrop-filter 0.35s ease,
                padding 0.3s ease,
                box-shadow 0.3s ease;
}

.navbar.scrolled {
    background-color: rgba(255, 255, 255, 0.90);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
    padding-top: 12px;
    padding-bottom: 12px;
}

.navbar .logo a {
    display: inline-flex;
    align-items: center;
}

.navbar .logo img {
    height: 80px;
    width: auto;
    max-width: 320px;
    display: block;
    object-fit: contain;
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), height 0.3s ease;
}

.navbar .logo a:hover img {
    transform: scale(1.05);
}

.navbar.scrolled .logo img {
    height: 68px;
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
    align-items: center;
    gap: 4px;
}

.navbar .main-nav li {
    margin-left: 0;
}

.navbar .main-nav li a {
    text-decoration: none;
    color: #946A61;
    font-weight: 700;
    padding: 8px 14px;
    font-size: 16px;
    border-radius: 99px;
    letter-spacing: 0.5px;
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.navbar .main-nav li a:hover,
.navbar .main-nav li a.active {
    background-color: rgba(148, 106, 97, 0.14);
    color: #946A61;
    transform: translateY(-1px);
}

.navbar .header-icons {
    display: flex;
    margin-left: 20px;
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

/* ---------------- 手機版漢堡選單按鈕（≤768px 顯示） ---------------- */
.navbar .nav-toggle {
    display: none; /* 桌機隱藏 */
    flex-direction: column;
    justify-content: center;
    gap: 6px;
    width: 44px;
    height: 44px;
    padding: 10px;
    border: none;
    border-radius: 8px;
    background-color: rgba(148, 106, 97, 0.15);
    cursor: pointer;
}

.navbar .nav-toggle .nav-toggle-bar {
    display: block;
    width: 100%;
    height: 3px;
    border-radius: 2px;
    background-color: #946A61;
    transition: transform 0.3s ease, opacity 0.3s ease;
}

/* 漢堡 → X 動畫 */
.navbar .nav-toggle.open .nav-toggle-bar:nth-child(1) {
    transform: translateY(9px) rotate(45deg);
}

.navbar .nav-toggle.open .nav-toggle-bar:nth-child(2) {
    opacity: 0;
}

.navbar .nav-toggle.open .nav-toggle-bar:nth-child(3) {
    transform: translateY(-9px) rotate(-45deg);
}

.navbar .nav-toggle:focus-visible {
    outline: 3px solid #946A61;
    outline-offset: 3px;
}

/* ---------------- 回到頂端按鈕（兩頁共用，由 JS 動態加入） ---------------- */
.back-to-top {
    position: fixed;
    right: 20px;
    bottom: 20px;
    z-index: 1500;
    width: 48px;
    height: 48px;
    border: none;
    border-radius: 50%;
    background-color: #946A61;
    color: #ffffff;
    font-size: 20px;
    font-family: 'Zen Maru Gothic', sans-serif;
    line-height: 1;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
    opacity: 0;
    visibility: hidden;
    transform: translateY(10px);
    transition: opacity 0.3s ease, transform 0.3s ease, visibility 0.3s, background-color 0.2s ease;
}

.back-to-top.show {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
}

.back-to-top:hover {
    background-color: #7D574F;
}

.back-to-top:focus-visible {
    outline: 3px solid #EEEADE;
    outline-offset: 3px;
}

/* ---------------- 無障礙：使用者系統要求「減少動態」時，停用動畫與平滑捲動 ---------------- */
@media (prefers-reduced-motion: reduce) {
    html {
        scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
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
    font-size: 0.95em;
}

/* 頁尾導流連結列 */
footer .footer-links {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 8px 24px;
    margin-bottom: 12px;
}

footer .footer-links a {
    color: #ffffff;
    text-decoration: none;
    font-size: 1em;
    font-weight: 700;
    opacity: 0.85;
    transition: opacity 0.2s ease;
    display: inline-flex;
    align-items: center;
    gap: 6px;
}

footer .footer-links img {
    width: 18px;
    height: 18px;
    object-fit: contain;
}

footer .footer-links a:hover {
    opacity: 1;
    text-decoration: underline;
}

/* ---------------- 響應式適配 (RWD) ---------------- */
@media (max-width: 768px) {
    .navbar {
        padding: 14px 18px;
    }
    .navbar .logo img {
        height: 60px;
        width: auto;
        max-width: 220px;
    }
    .navbar .nav-toggle {
        display: flex; /* 手機顯示漢堡按鈕 */
    }
    /* 手機版：導覽列收合為頂級毛玻璃下拉面板 */
    .navbar .main-nav {
        display: none;
        position: absolute;
        top: calc(100% + 8px);
        left: 14px;
        right: 14px;
        flex-direction: column;
        align-items: stretch;
        margin: 0;
        padding: 14px 18px 20px;
        background-color: rgba(255, 255, 255, 0.96);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border: 1px solid rgba(148, 106, 97, 0.18);
        border-radius: 20px;
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.16);
    }
    .navbar .main-nav.open {
        display: flex;
        animation: menu-slide-down 0.28s cubic-bezier(0.16, 1, 0.3, 1);
    }
    @keyframes menu-slide-down {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    .navbar .main-nav ul {
        flex-direction: column;
        align-items: stretch;
        width: 100%;
        gap: 0;
    }
    .navbar .main-nav li {
        width: 100%;
        margin-left: 0;
        border-bottom: 1px solid rgba(148, 106, 97, 0.1);
    }
    .navbar .main-nav li:last-child {
        border-bottom: none;
    }
    .navbar .main-nav li a {
        display: block;
        font-size: 16px;
        padding: 12px 10px;
        border-radius: 10px;
    }
    .navbar .header-icons {
        margin-left: 0;
        margin-top: 14px;
        justify-content: center;
        gap: 12px;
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
        const path = (window.location.pathname || '').toLowerCase();
        const isExperience = path.includes('experience.html');
        const is404 = path.includes('404.html') || document.title.includes('404') || !!document.querySelector('meta[name="robots"][content*="noindex"]');
        // ????????????
        const homeUrl = 'index.html';

        let navItemsHtml = '';
        if (isExperience) {
            // ?????TOP?????ABOUT/EVENT/COLLAB/CONTACT ????????
            navItemsHtml = `
                <li><a href="${homeUrl}">TOP</a></li>
                <li><a href="#brand-intro" data-anchor="brand-intro">ABOUT</a></li>
                <li><a href="#events" data-anchor="events">EVENT</a></li>
                <li><a href="#collab" data-anchor="collab">COLLAB</a></li>
                <li><a href="#contact" data-anchor="contact">CONTACT</a></li>
            `;
        } else if (is404) {
            // ? 404 ??? GitHub Pages ?????????? 404?
            navItemsHtml = `
                <li><a href="${homeUrl}">TOP</a></li>
                <li><a href="${homeUrl}#character-intro">CHARACTERS</a></li>
                <li><a href="experience.html">EXPERIENCE</a></li>
                <li><a href="experience.html#contact">CONTACT</a></li>
            `;
        } else {
            // ????????? /?/micebox/ ? /index.html ????
            navItemsHtml = `
                <li><a href="#hero" data-anchor="hero">TOP</a></li>
                <li><a href="#brand-intro" data-anchor="brand-intro">ABOUT</a></li>
                <li><a href="#character-intro" data-anchor="character-intro">CHARACTERS</a></li>
                <li><a href="#gallery" data-anchor="gallery">GALLERY</a></li>
                <li><a href="#goods" data-anchor="goods">GOODS</a></li>
                <li><a href="experience.html">EXPERIENCE</a></li>
                <li><a href="experience.html#contact">CONTACT</a></li>
            `;
        }

        const logoHref = homeUrl;

        this.innerHTML = `
        <header class="navbar">
            <div class="logo"><a href="${logoHref}"><img src="images/logo.png" alt="鼠鼠盒子 MICEBOX 品牌標誌"></a></div>
            <button type="button" class="nav-toggle" aria-label="開啟選單" aria-expanded="false" aria-controls="site-main-nav">
                <span class="nav-toggle-bar"></span>
                <span class="nav-toggle-bar"></span>
                <span class="nav-toggle-bar"></span>
            </button>
            <nav class="main-nav" id="site-main-nav">
                <ul>
                    ${navItemsHtml}
                </ul>
                <div class="header-icons">
                    <a href="${SITE_LINKS.instagram}" target="_blank" rel="noopener" aria-label="Instagram（開新視窗）"><img src="images/icon_ig.svg" alt="Instagram"></a>
                    <a href="${SITE_LINKS.facebook}" target="_blank" rel="noopener" aria-label="Facebook（開新視窗）"><img src="images/icon_fb.svg" alt="Facebook"></a>
                </div>
            </nav>
        </header>
        `;

        this.wireMobileMenu();
        this.wireAnchorScroll();
        this.wireNavbarScroll();
    }

    // 平滑錨點跳轉與自適應位移處理
    wireAnchorScroll() {
        const links = this.querySelectorAll('.main-nav a, .logo a');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (!href) return;

                // 若為本頁錨點 (以 # 開頭)
                if (href.startsWith('#')) {
                    const targetEl = document.querySelector(href);
                    if (targetEl) {
                        e.preventDefault();
                        targetEl.scrollIntoView({ behavior: 'smooth' });
                        if (history.pushState) history.pushState(null, '', href);
                    }
                } else if (href.includes('#')) {
                    // 若連結帶有檔名 + 錨點，且檔名剛好就是當前頁面
                    const [file, hash] = href.split('#');
                    const currentFile = (window.location.pathname || '').split('/').pop() || 'index.html';
                    if (file === currentFile && hash) {
                        const targetEl = document.getElementById(hash);
                        if (targetEl) {
                            e.preventDefault();
                            targetEl.scrollIntoView({ behavior: 'smooth' });
                            if (history.pushState) history.pushState(null, '', '#' + hash);
                        }
                    }
                }
            });
        });
    }

    // 捲動監聽：毛玻璃背景切換 + 當前對應章節高亮
    wireNavbarScroll() {
        const navbar = this.querySelector('.navbar');
        const linksWithAnchor = this.querySelectorAll('.main-nav a[data-anchor]');

        const onScroll = () => {
            const scrollY = window.scrollY;
            if (navbar) {
                navbar.classList.toggle('scrolled', scrollY > 40);
            }

            if (linksWithAnchor.length > 0) {
                const midScreen = scrollY + 160;
                let activeId = '';
                linksWithAnchor.forEach(link => {
                    const id = link.getAttribute('data-anchor');
                    const el = document.getElementById(id);
                    if (el && midScreen >= el.offsetTop) {
                        activeId = id;
                    }
                });
                linksWithAnchor.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('data-anchor') === activeId);
                });
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // 手機版漢堡選單開合：點按鈕切換、點連結 / 點外面 / 按 Esc 自動收合
    wireMobileMenu() {
        const toggle = this.querySelector('.nav-toggle');
        const nav = this.querySelector('.main-nav');
        if (!toggle || !nav) return;

        const setOpen = (open) => {
            nav.classList.toggle('open', open);
            toggle.classList.toggle('open', open);
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            toggle.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
        };

        toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
        nav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => setOpen(false));
        });
        document.addEventListener('click', (event) => {
            if (nav.classList.contains('open') && !this.contains(event.target)) {
                setOpen(false);
            }
        });
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && nav.classList.contains('open')) {
                setOpen(false);
            }
        });
    }
}

// 2. 定義共用頁尾元件 <site-footer>
class SiteFooter extends HTMLElement {
    connectedCallback() {
        const currentYear = new Date().getFullYear();
        this.innerHTML = `
        <footer>
            <!--  導流列：社群 + 賣場 + 合作洽詢，讓訪客隨時能到達轉換點  -->
            <nav class="footer-links" aria-label="社群與商店連結">
                <a href="${SITE_LINKS.shopee}" target="_blank" rel="noopener">蝦皮商店</a>
                <a href="${SITE_LINKS.lineSticker}?utm_source=micebox_web&utm_medium=footer&utm_campaign=line_sticker" target="_blank" rel="noopener">LINE 貼圖小舖</a>
                <a href="${SITE_LINKS.instagram}" target="_blank" rel="noopener"><img src="images/icon_ig.svg" alt="">Instagram</a>
                <a href="${SITE_LINKS.facebook}" target="_blank" rel="noopener"><img src="images/icon_fb.svg" alt="">Facebook</a>
                <a href="mailto:${SITE_LINKS.email}">合作洽詢</a>
            </nav>
            <p class="copyright">© Copyright 鼠鼠盒子 MICEBOX ${currentYear}</p>
        </footer>
        `;
    }
}

// 註冊 Custom Elements
customElements.define('site-header', SiteHeader);
customElements.define('site-footer', SiteFooter);

// ============================================================
// 全站共用互動：回到頂端按鈕 + 捲動淡入（index.html / experience.html 皆生效）
// ============================================================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.addEventListener('DOMContentLoaded', () => {
    // --- 回到頂端按鈕：捲超過 400px 才浮出 ---
    const backToTop = document.createElement('button');
    backToTop.type = 'button';
    backToTop.className = 'back-to-top';
    backToTop.setAttribute('aria-label', '回到頁面頂端');
    backToTop.textContent = '↑';
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? 'auto' : 'smooth' });
    });
    document.body.appendChild(backToTop);
    const toggleBackToTop = () => backToTop.classList.toggle('show', window.scrollY > 400);
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();

    // 處理頁面加載時若 URL 帶有 #錨點 (例如 experience.html#contact)，精確平滑位移至目標
    if (window.location.hash) {
        const hashTarget = document.querySelector(window.location.hash);
        if (hashTarget) {
            setTimeout(() => {
                hashTarget.scrollIntoView({ behavior: 'smooth' });
            }, 150);
        }
    }
});
