/* GPL Mods Unified App Shell (Sidebar + Desktop Hamburger, Mobile Drawer, Custom Dropdowns, Image Download Shield) */
(function () {
    const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const hash = (location.hash || '').toLowerCase();
    const COLLAPSE_KEY = 'gpl_sidebar_collapsed';

    function isActive(target) {
        if (target === 'checker') return path === 'signer.html' && hash === '#checker';
        if (target === 'signer.html') return path === 'signer.html' && hash !== '#checker';
        if (target === 'store.html') return path === 'store.html' || path === 'archive.html';
        return path === target;
    }

    // =========================================================================
    // 1. GLOBAL IMAGE LONG-PRESS & DOWNLOAD PREVENTION SHIELD
    // =========================================================================
    function installImageProtection() {
        if (window.__gplImageShieldInstalled) return;
        window.__gplImageShieldInstalled = true;

        function hardenImage(img) {
            if (!img || img.tagName !== 'IMG') return;
            img.setAttribute('draggable', 'false');
            img.oncontextmenu = function () { return false; };
        }

        document.querySelectorAll('img').forEach(hardenImage);

        const obs = new MutationObserver(mutations => {
            for (const m of mutations) {
                for (const node of m.addedNodes) {
                    if (node.nodeType !== 1) continue;
                    if (node.tagName === 'IMG') hardenImage(node);
                    else if (node.querySelectorAll) node.querySelectorAll('img').forEach(hardenImage);
                }
            }
        });
        obs.observe(document.documentElement, { childList: true, subtree: true });

        document.addEventListener('contextmenu', function (e) {
            const target = e.target;
            if (!target) return;
            if (
                target.tagName === 'IMG' ||
                (target.closest && target.closest('.item-icon-wrapper, .logo-wrapper, .cat-card, .subcat-pill, .ipa-choice, .wave-logo-item, .app-sidebar-brand, .app-mobile-brand'))
            ) {
                e.preventDefault();
            }
        }, true);

        document.addEventListener('dragstart', function (e) {
            if (e.target && e.target.tagName === 'IMG') {
                e.preventDefault();
            }
        }, true);
    }

    // =========================================================================
    // 2. CUSTOM DROPDOWN UI ENGINE (NO NATIVE BROWSER SELECT POPUPS)
    // =========================================================================
    function closeAllDropdowns(exceptWrap) {
        document.querySelectorAll('.gpl-dropdown.open').forEach(dd => {
            if (dd !== exceptWrap) dd.classList.remove('open');
        });
    }

    function enhanceSelect(selectEl) {
        if (!selectEl || selectEl.dataset.gplSelectEnhanced === '1') return;
        selectEl.dataset.gplSelectEnhanced = '1';

        const wrap = document.createElement('div');
        wrap.className = 'gpl-dropdown';

        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'gpl-dropdown-trigger';
        trigger.setAttribute('aria-haspopup', 'listbox');
        trigger.setAttribute('aria-expanded', 'false');

        const labelSpan = document.createElement('span');
        labelSpan.className = 'gpl-dropdown-label';
        const chev = document.createElement('i');
        chev.className = 'fas fa-chevron-down gpl-dropdown-chevron';
        trigger.appendChild(labelSpan);
        trigger.appendChild(chev);

        const menu = document.createElement('div');
        menu.className = 'gpl-dropdown-menu';
        menu.setAttribute('role', 'listbox');

        selectEl.parentNode.insertBefore(wrap, selectEl);
        wrap.appendChild(trigger);
        wrap.appendChild(menu);
        wrap.appendChild(selectEl);
        selectEl.classList.add('gpl-select-native-hidden');
        selectEl.tabIndex = -1;

        function rebuildOptions(filterText) {
            const opts = Array.from(selectEl.options || []);
            const currentVal = selectEl.value;
            const selectedOpt = opts.find(o => o.value === currentVal) || opts[0];
            labelSpan.textContent = selectedOpt ? selectedOpt.textContent : 'Select option...';

            menu.innerHTML = '';

            if (opts.length > 7) {
                const searchWrap = document.createElement('div');
                searchWrap.className = 'gpl-dropdown-search-wrap';
                const searchInp = document.createElement('input');
                searchInp.type = 'text';
                searchInp.className = 'gpl-dropdown-search';
                searchInp.placeholder = 'Search options...';
                searchInp.value = filterText || '';
                searchInp.addEventListener('click', e => e.stopPropagation());
                searchInp.addEventListener('input', () => {
                    renderFilteredOptions(opts, currentVal, searchInp.value);
                });
                searchWrap.appendChild(searchInp);
                menu.appendChild(searchWrap);
            }

            const listHolder = document.createElement('div');
            listHolder.className = 'gpl-dropdown-list';
            menu.appendChild(listHolder);
            renderFilteredOptions(opts, currentVal, filterText || '');
        }

        function renderFilteredOptions(opts, currentVal, query) {
            const listHolder = menu.querySelector('.gpl-dropdown-list');
            if (!listHolder) return;
            const q = (query || '').toLowerCase().trim();
            const filtered = q ? opts.filter(o => o.textContent.toLowerCase().includes(q)) : opts;

            if (filtered.length === 0) {
                listHolder.innerHTML = '<div style="padding:10px;font-size:0.78rem;color:#8b92a8;text-align:center;">No matching options</div>';
                return;
            }

            listHolder.innerHTML = '';
            filtered.forEach(opt => {
                const btn = document.createElement('button');
                btn.type = 'button';
                const isSel = opt.value === currentVal;
                btn.className = 'gpl-dropdown-option' + (isSel ? ' selected' : '');
                btn.setAttribute('role', 'option');
                btn.setAttribute('aria-selected', isSel ? 'true' : 'false');
                if (opt.disabled) btn.disabled = true;

                const txt = document.createElement('span');
                txt.textContent = opt.textContent;
                btn.appendChild(txt);

                if (isSel) {
                    const chk = document.createElement('i');
                    chk.className = 'fas fa-check gpl-opt-check';
                    btn.appendChild(chk);
                }

                btn.addEventListener('click', e => {
                    e.stopPropagation();
                    selectEl.value = opt.value;
                    selectEl.dispatchEvent(new Event('change', { bubbles: true }));
                    wrap.classList.remove('open');
                    trigger.setAttribute('aria-expanded', 'false');
                    rebuildOptions('');
                });

                listHolder.appendChild(btn);
            });
        }

        trigger.addEventListener('click', e => {
            e.stopPropagation();
            const willOpen = !wrap.classList.contains('open');
            closeAllDropdowns(wrap);
            if (willOpen) {
                rebuildOptions('');
                wrap.classList.add('open');
                trigger.setAttribute('aria-expanded', 'true');
                const searchBox = menu.querySelector('.gpl-dropdown-search');
                if (searchBox) setTimeout(() => searchBox.focus(), 20);
            } else {
                wrap.classList.remove('open');
                trigger.setAttribute('aria-expanded', 'false');
            }
        });

        selectEl.addEventListener('change', () => rebuildOptions(''));

        const optObserver = new MutationObserver(() => rebuildOptions(''));
        optObserver.observe(selectEl, { childList: true, subtree: true, characterData: true });

        rebuildOptions('');
    }

    function initCustomSelects() {
        document.querySelectorAll('select').forEach(enhanceSelect);
        if (!window.__gplDropdownGlobalEvents) {
            window.__gplDropdownGlobalEvents = true;
            document.addEventListener('click', () => closeAllDropdowns(null));
            document.addEventListener('keydown', e => {
                if (e.key === 'Escape') closeAllDropdowns(null);
            });
        }
    }

    window.GplRefreshSelects = initCustomSelects;

    // =========================================================================
    // 3. APP SHELL (SIDEBAR, DESKTOP HAMBURGER OPEN/CLOSE, MOBILE DRAWER)
    // =========================================================================
    function initAppShell() {
        installImageProtection();

        if (!document.querySelector('.app-sidebar')) {
            document.body.classList.add('has-app-shell');

            // Wrap existing body content in .app-main-wrap without breaking scripts/modals
            const mainWrap = document.createElement('div');
            mainWrap.className = 'app-main-wrap';
            const nodes = Array.from(document.body.childNodes);
            nodes.forEach(n => {
                if (n.nodeType === 1 && (n.classList.contains('ambient-glow') || n.classList.contains('copy-toast') || n.tagName === 'SCRIPT' || n.classList.contains('gpl-policy-modal') || n.classList.contains('gpl-debugger-modal'))) {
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
                <div class="app-sidebar-head">
                    <a href="store.html" class="app-sidebar-brand">
                        <img src="./favicon.png" alt="GPL Mods" draggable="false">
                        <div class="app-sidebar-brand-text">
                            <strong>GPL Mods</strong>
                            <span>iOS Signing Suite</span>
                        </div>
                    </a>
                    <button type="button" class="app-sidebar-toggle-btn" id="gplSidebarCollapseBtn" title="Close sidebar menu" aria-label="Close sidebar menu">
                        <i class="fas fa-bars"></i>
                    </button>
                </div>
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
                    <a href="https://sideloading.net/" target="_blank" rel="noopener" class="app-nav-link"><i class="fas fa-arrow-up-right-from-square"></i><span>NexSideloading</span></a>
                </nav>
                <div class="app-sidebar-footer">
                    <a href="https://gplmods.webredirect.org" target="_blank" rel="noopener" class="app-sidebar-pill"><i class="fas fa-globe"></i><span>GPL Mods Portal</span></a>
                    <a href="https://t.me/+PFCCNra6NEk0YmRl" target="_blank" rel="noopener" class="app-sidebar-pill"><i class="fab fa-telegram"></i><span>Telegram Channel</span></a>
                </div>
            `;

            const desktopMenuBtn = document.createElement('button');
            desktopMenuBtn.type = 'button';
            desktopMenuBtn.className = 'app-desktop-menu-btn';
            desktopMenuBtn.id = 'gplDesktopMenuBtn';
            desktopMenuBtn.title = 'Open navigation menu';
            desktopMenuBtn.setAttribute('aria-label', 'Open navigation menu');
            desktopMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';

            const backdrop = document.createElement('div');
            backdrop.className = 'app-sidebar-backdrop';
            backdrop.id = 'gplSidebarBackdrop';

            const mobileBar = document.createElement('div');
            mobileBar.className = 'app-mobile-bar';
            mobileBar.innerHTML = `
                <a href="store.html" class="app-mobile-brand">
                    <img src="./favicon.png" alt="GPL Mods" draggable="false">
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
            document.body.insertBefore(desktopMenuBtn, mainWrap);
            document.body.appendChild(bottomNav);

            // Mobile Drawer toggle
            const toggleMobileMenu = (open) => {
                sidebar.classList.toggle('open', open);
                backdrop.classList.toggle('open', open);
            };

            // Desktop Sidebar Open/Close toggle
            const setDesktopCollapsed = (collapsed) => {
                document.body.classList.toggle('sidebar-collapsed', collapsed);
                try {
                    localStorage.setItem(COLLAPSE_KEY, collapsed ? '1' : '0');
                } catch (_) {}
            };

            try {
                if (window.innerWidth > 920 && localStorage.getItem(COLLAPSE_KEY) === '1') {
                    document.body.classList.add('sidebar-collapsed');
                }
            } catch (_) {}

            document.getElementById('gplMobileMenuBtn').addEventListener('click', () => {
                toggleMobileMenu(!sidebar.classList.contains('open'));
            });
            document.getElementById('gplSidebarCollapseBtn').addEventListener('click', () => {
                if (window.innerWidth <= 920) {
                    toggleMobileMenu(false);
                } else {
                    setDesktopCollapsed(true);
                }
            });
            desktopMenuBtn.addEventListener('click', () => setDesktopCollapsed(false));
            backdrop.addEventListener('click', () => toggleMobileMenu(false));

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

        // Convert all <select> controls to themed custom dropdown UI
        initCustomSelects();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAppShell);
    } else {
        initAppShell();
    }
})();
