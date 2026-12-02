/**
 * Next-Gen 3D Wave Orbit Animation (inspired by sideloading.net)
 * Renders floating multi-depth app/tool icons across background, midground, and foreground layers
 * with smooth sine waves, pointer parallax, gentle collision avoidance, and download-protected image shields.
 */
(function () {
    'use strict';

    var LOCAL_WAVE_ICONS = [
        { name: 'ESign', url: './icons/esign.png', href: 'store.html' },
        { name: 'KSign', url: './icons/ksign.png', href: 'store.html' },
        { name: 'Feather', url: './icons/feather.png', href: 'store.html' },
        { name: 'Scarlet', url: './icons/scarlet.jpeg', href: 'store.html' },
        { name: 'SideInstaller', url: './icons/sideinstaller.png', href: 'store.html' },
        { name: 'TrollInstaller X', url: './icons/trollinstallerx.png', href: 'store.html' },
        { name: 'Zeus', url: './icons/zeus.png', href: 'store.html' },
        { name: 'AltLoad', url: './icons/altload.webp', href: 'store.html' },
        { name: 'Dopamine', url: './icons/dopamine.png', href: 'store.html' },
        { name: 'Dopamine Roothide', url: './icons/dopamine-roothide.jpeg', href: 'store.html' },
        { name: 'Taurine', url: './icons/taurine.png', href: 'store.html' },
        { name: 'Chimera', url: './icons/chimera.jpg', href: 'store.html' },
        { name: 'unc0ver', url: './icons/unc0ver.png', href: 'store.html' },
        { name: 'XinaA15', url: './icons/xina.png', href: 'store.html' },
        { name: 'Fugu15', url: './icons/fugu15.png', href: 'store.html' },
        { name: 'Odyssey', url: './icons/odyssey.png', href: 'store.html' },
        { name: 'Electra', url: './icons/electra.png', href: 'store.html' },
        { name: 'OSign', url: './icons/osign.png', href: 'store.html' },
        { name: 'Enterprise Certs', url: './icons/cert.png', href: 'store.html' },
        { name: 'NexSideloading', url: './icons/nexsideloading.png', href: 'store.html' },
        { name: 'AppleJr', url: './icons/applejr.jpg', href: 'store.html' },
        { name: 'Skibidi Tech', url: './icons/skibiditech.jpg', href: 'store.html' },
        { name: 'Khoindvn', url: './icons/khoindvn.webp', href: 'store.html' },
        { name: 'AltStore', url: './icons/altstore.png', href: 'store.html' },
        { name: 'SideStore', url: './icons/sidestore.png', href: 'store.html' },
        { name: 'LiveContainer', url: './icons/livecontainer.png', href: 'store.html' }
    ];

    function createProtectedWaveItem(waveLayer, app, data, copyIndex) {
        var wrapper = document.createElement('a');
        wrapper.href = app.href || 'store.html';
        wrapper.title = app.name;
        wrapper.className = 'wave-logo-item ' + data.layer;
        wrapper.setAttribute('aria-label', app.name);
        wrapper.setAttribute('draggable', 'false');
        wrapper.dataset.copyIndex = String(copyIndex);
        wrapper.style.position = 'absolute';
        wrapper.style.left = '0';
        wrapper.style.top = '0';
        wrapper.style.rotate = data.rotation + 'deg';
        wrapper.oncontextmenu = function () { return false; };

        var img = document.createElement('img');
        img.src = app.url;
        img.alt = app.name;
        img.className = 'wave-logo';
        img.draggable = false;
        img.oncontextmenu = function () { return false; };
        img.onerror = function () {
            this.onerror = null;
            this.src = './favicon.png';
        };

        wrapper.appendChild(img);
        waveLayer.appendChild(wrapper);
        return wrapper;
    }

    function animateWave(container, waveLayer, items) {
        var startTime = null;
        var currentLoopWidth = 1;
        var currentContainerWidth = 1;
        var currentContainerHeight = 1;
        var edgeBuffer = 160;
        var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        var layerConfigs = {
            background: { speed: 24, ampY: 18, zAmp: 16 },
            midground: { speed: 40, ampY: 14, zAmp: 32 },
            foreground: { speed: 58, ampY: 10, zAmp: 46 }
        };

        var mouseX = 0, mouseY = 0;
        var targetMouseX = 0, targetMouseY = 0;

        function handleMouseMove(e) {
            targetMouseX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
            targetMouseY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        }
        window.addEventListener('mousemove', handleMouseMove, { passive: true });

        function updateDimensions() {
            currentContainerWidth = container.clientWidth || 320;
            currentContainerHeight = container.clientHeight || 190;
            edgeBuffer = 160;
            currentLoopWidth = currentContainerWidth + edgeBuffer * 2;

            waveLayer.style.position = 'absolute';
            waveLayer.style.left = (-edgeBuffer) + 'px';
            waveLayer.style.top = '0';
            waveLayer.style.width = currentLoopWidth + 'px';
            waveLayer.style.height = '100%';
        }

        if (typeof ResizeObserver !== 'undefined') {
            var ro = new ResizeObserver(updateDimensions);
            ro.observe(container);
        } else {
            window.addEventListener('resize', updateDimensions, { passive: true });
        }
        updateDimensions();

        function frame(timestamp) {
            if (!startTime) startTime = timestamp;
            var elapsed = reducedMotion ? 0 : (timestamp - startTime) / 1000;
            var width = currentLoopWidth;
            var height = currentContainerHeight;
            var mobile = window.innerWidth <= 768;

            mouseX += (targetMouseX - mouseX) * 0.05;
            mouseY += (targetMouseY - mouseY) * 0.05;

            var positions = items.map(function (item) {
                var cfg = layerConfigs[item.layer];
                var baseX = item.xRatio * width;
                var speed = cfg.speed * item.speedOffset;
                var x = (baseX + elapsed * speed) % width;
                if (x < 0) x += width;

                var wave1 = Math.sin(x * 0.0055 + elapsed * 0.9 * item.speedOffset);
                var wave2 = Math.cos(x * 0.0032 - elapsed * 0.65 * item.speedOffset) * 0.55;
                var wave3 = Math.sin(x * 0.002 + elapsed * 0.38) * 0.35;
                var combinedWave = wave1 + wave2 + wave3;

                var mobileScale = mobile ? 0.65 : 1;
                var y = height / 2 - 28 + item.baseY + combinedWave * cfg.ampY * mobileScale;

                var pX = mouseX * (item.layer === 'foreground' ? 24 : item.layer === 'midground' ? 16 : 8);
                var pY = mouseY * (item.layer === 'foreground' ? 16 : item.layer === 'midground' ? 12 : 6);

                return {
                    x: x + pX,
                    y: y + pY,
                    z: Math.sin(elapsed * 0.55 + item.zPhase) * cfg.zAmp
                };
            });

            var avoidDist = mobile ? 56 : 78;
            var maxAvoid = mobile ? 10 : 14;
            var forces = items.map(function () { return { x: 0, y: 0 }; });

            for (var i = 0; i < items.length; i++) {
                for (var j = i + 1; j < items.length; j++) {
                    var dx = positions[j].x - positions[i].x;
                    var dy = positions[j].y - positions[i].y;
                    if (dx > width / 2) dx -= width;
                    if (dx < -width / 2) dx += width;
                    var dist = Math.hypot(dx, dy);
                    if (dist < avoidDist) {
                        var nx = dist < 0.001 ? Math.cos(i * 1.7 + j) : dx / dist;
                        var ny = dist < 0.001 ? Math.sin(i * 1.7 + j) : dy / dist;
                        var push = ((avoidDist - dist) / avoidDist) * 10;
                        forces[i].x -= nx * push;
                        forces[i].y -= ny * push;
                        forces[j].x += nx * push;
                        forces[j].y += ny * push;
                    }
                }
            }

            items.forEach(function (item, idx) {
                var tx = forces[idx].x;
                var ty = forces[idx].y;
                var len = Math.hypot(tx, ty);
                if (len > maxAvoid) {
                    tx *= maxAvoid / len;
                    ty *= maxAvoid / len;
                }
                item.avoidX += (tx - item.avoidX) * 0.08;
                item.avoidY += (ty - item.avoidY) * 0.08;

                var finalX = positions[idx].x + item.avoidX;
                var finalY = positions[idx].y + item.avoidY;
                var zVal = positions[idx].z;
                var zIdx = item.layer === 'foreground' ? 100 : (item.layer === 'midground' ? 50 : 10);

                item.nodes.forEach(function (node, copyIdx) {
                    var copyX = finalX + (copyIdx - 1) * width;
                    node.style.transform = 'translate3d(' + copyX.toFixed(1) + 'px,' + finalY.toFixed(1) + 'px,' + zVal.toFixed(1) + 'px)';
                    node.style.zIndex = String(zIdx);
                });
            });

            if (!reducedMotion) {
                requestAnimationFrame(frame);
            }
        }

        requestAnimationFrame(frame);
    }

    function initHeroWave() {
        var container = document.querySelector('.logo-wave-container');
        if (!container) return;
        var waveLayer = container.querySelector('.wave-layer');
        if (!waveLayer) return;

        var targetCount = Math.max(12, Math.min(LOCAL_WAVE_ICONS.length, Math.ceil((container.clientWidth || 720) / 58) + 6));
        var chosen = [];
        for (var i = 0; i < targetCount; i++) {
            chosen.push(LOCAL_WAVE_ICONS[i % LOCAL_WAVE_ICONS.length]);
        }

        waveLayer.innerHTML = '';
        var motionItems = chosen.map(function (app, idx) {
            var roll = Math.random();
            var layer = roll < 0.3 ? 'background' : (roll < 0.78 ? 'midground' : 'foreground');
            var data = {
                app: app,
                xRatio: (idx + 0.5) / chosen.length,
                baseY: (Math.random() - 0.5) * 44,
                speedOffset: Math.random() * 0.45 + 0.78,
                zPhase: Math.random() * Math.PI * 2,
                rotation: (Math.random() - 0.5) * 14,
                avoidX: 0,
                avoidY: 0,
                layer: layer,
                nodes: []
            };
            for (var copy = -1; copy <= 1; copy++) {
                data.nodes.push(createProtectedWaveItem(waveLayer, app, data, copy));
            }
            return data;
        });

        animateWave(container, waveLayer, motionItems);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHeroWave, { once: true });
    } else {
        initHeroWave();
    }
})();
