/* GPL Mods Unified App Shell (Sidebar, Mobile Drawer, Bottom Nav, Custom File Pickers) */
(function () {
    const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const hash = (location.hash || '').toLowerCase();

    function isActive(target) {
        if (target === 'checker') return path === 'signer.html' && hash === '#checker';
        if (target === 'signer.html') return path === 'signer.html' && hash !== '#checker';
        if (target === 'store.html') return path === 'store.html' || path === 'archive.html';
        return path === target;
    }

    function initAppShell() {
        if (document.querySelector('.app-sidebar')) return;
        document.body.classList.add('has-app-shell');

        // Wrap existing body content in .app-main-wrap without breaking scripts/modals
        const mainWrap = document.createElement('div');
        mainWrap.className = 'app-main-wrap';
        const nodes = Array.from(document.body.childNodes);
        nodes.forEach(n => {
            if (n.nodeType === 1 && (n.classList.contains('ambient-glow') || n.classList.contains('copy-toast') || n.tagName === 'SCRIPT')) {
                return;
            }
            mainWrap.appendChild(n);
        });
        document.body.insertBefore(mainWrap, document.body.firstChild);

        const navItems = [
            { href: 'store.html', icon: 'fa-store', label: 'Store & Anti-Revoke DNS', match: 'store.html' },
            { href: 'signer.html', icon: 'fa-signature', label: 'Browser IPA Signer', match: 'signer.html' },
            { href: 'signer.html#checker', icon: 'fa-shield-halved', label: 'Cert Checker & Editor', match: 'checker' },
            { href: 'profile-builder.html', icon: 'fa-sliders', label: 'Profile Builder', match: 'profile-builder.html' },
            { href: 'index.html', icon: 'fa-book-open', label: 'Sideloading Guide & FAQ', match: 'index.html' }
        ];

        const sidebar = document.createElement('aside');
        sidebar.className = 'app-sidebar';
        sidebar.id = 'gplAppSidebar';
        sidebar.innerHTML = `
            <a href="store.html" class="app-sidebar-brand">
                <img src="./favicon.png" alt="GPL Mods">
                <div class="app-sidebar-brand-text">
                    <strong>GPL Mods</strong>
                    <span>iOS Signing Suite</span>
                </div>
            </a>
            <div class="app-nav-group-label">Workspace</div>
            <nav class="app-nav-list" aria-label="Primary Sidebar">
                ${navItems.map(it => `
                    <a href="${it.href}" class="app-nav-link ${isActive(it.match) ? 'active' : ''}" data-shell-target="${it.match}">
                        <i class="fas ${it.icon}"></i>
                        <span>${it.label}</span>
                    </a>
                `).join('')}
            </nav>
            <div class="app-nav-group-label" style="margin-top:12px;">Verified Sources</div>
            <nav class="app-nav-list">
                <a href="https://khoindvn.io.vn/" target="_blank" rel="noopener" class="app-nav-link"><i class="fas fa-arrow-up-right-from-square"></i><span>Khoindvn DNS</span></a>
                <a href="https://applejr.net/" target="_blank" rel="noopener" class="app-nav-link"><i class="fas fa-arrow-up-right-from-square"></i><span>AppleJr.net</span></a>
                <a href="https://skibiditech.co/app.html" target="_blank" rel="noopener" class="app-nav-link"><i class="fas fa-arrow-up-right-from-square"></i><span>Skibidi Tech</span></a>
            </nav>
            <div class="app-sidebar-footer">
                <a href="https://gplmods.webredirect.org" target="_blank" rel="noopener" class="app-sidebar-pill"><i class="fas fa-globe"></i><span>GPL Mods Portal</span></a>
                <a href="https://t.me/+PFCCNra6NEk0YmRl" target="_blank" rel="noopener" class="app-sidebar-pill"><i class="fab fa-telegram"></i><span>Telegram Channel</span></a>
            </div>
        `;

        const backdrop = document.createElement('div');
        backdrop.className = 'app-sidebar-backdrop';
        backdrop.id = 'gplSidebarBackdrop';

        const mobileBar = document.createElement('div');
        mobileBar.className = 'app-mobile-bar';
        mobileBar.innerHTML = `
            <a href="store.html" class="app-mobile-brand">
                <img src="./favicon.png" alt="GPL Mods">
                <span>GPL Mods iOS</span>
            </a>
            <button type="button" class="app-menu-btn" id="gplMobileMenuBtn" aria-label="Open navigation menu">
                <i class="fas fa-bars"></i>
            </button>
        `;

        const bottomNav = document.createElement('nav');
        bottomNav.className = 'app-bottom-nav';
        bottomNav.setAttribute('aria-label', 'Mobile Bottom Navigation');
        const bottomItems = [
            { href: 'store.html', icon: 'fa-store', label: 'Store', match: 'store.html' },
            { href: 'signer.html', icon: 'fa-signature', label: 'Signer', match: 'signer.html' },
            { href: 'signer.html#checker', icon: 'fa-certificate', label: 'Certs', match: 'checker' },
            { href: 'profile-builder.html', icon: 'fa-sliders', label: 'Profiles', match: 'profile-builder.html' },
            { href: 'index.html', icon: 'fa-book-open', label: 'Guide', match: 'index.html' }
        ];
        bottomNav.innerHTML = bottomItems.map(it => `
            <a href="${it.href}" class="app-bottom-item ${isActive(it.match) ? 'active' : ''}" data-shell-target="${it.match}">
                <i class="fas ${it.icon}"></i>
                <span>${it.label}</span>
            </a>
        `).join('');

        document.body.insertBefore(mobileBar, mainWrap);
        document.body.insertBefore(backdrop, mainWrap);
        document.body.insertBefore(sidebar, mainWrap);
        document.body.appendChild(bottomNav);

        const toggleMenu = (open) => {
            sidebar.classList.toggle('open', open);
            backdrop.classList.toggle('open', open);
        };
        document.getElementById('gplMobileMenuBtn').addEventListener('click', () => {
            toggleMenu(!sidebar.classList.contains('open'));
        });
        backdrop.addEventListener('click', () => toggleMenu(false));

        // Keep active state synced when switching tabs on signer.html
        window.addEventListener('hashchange', () => {
            const h = (location.hash || '').toLowerCase();
            document.querySelectorAll('[data-shell-target]').forEach(el => {
                const t = el.getAttribute('data-shell-target');
                if (path === 'signer.html' && (t === 'signer.html' || t === 'checker')) {
                    el.classList.toggle('active', t === (h === '#checker' ? 'checker' : 'signer.html'));
                }
            });
        });

        // Enhance all .gpl-file-picker wrappers dynamically
        document.querySelectorAll('.gpl-file-picker input[type="file"]').forEach(input => {
            input.addEventListener('change', () => {
                const wrap = input.closest('.gpl-file-picker');
                if (!wrap) return;
                const titleEl = wrap.querySelector('.gpl-file-text strong');
                const subEl = wrap.querySelector('.gpl-file-text small');
                const badgeEl = wrap.querySelector('.gpl-file-badge');
                const f = input.files && input.files[0];
                if (f) {
                    wrap.classList.add('has-file');
                    if (titleEl) titleEl.textContent = f.name;
                    if (subEl) subEl.textContent = f.size > 1048576 ? `${(f.size / 1048576).toFixed(2)} MB` : `${Math.max(1, Math.round(f.size / 1024))} KB`;
                    if (badgeEl) badgeEl.textContent = 'Ready';
                } else {
                    wrap.classList.remove('has-file');
                }
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAppShell);
    } else {
        initAppShell();
    }
})();
