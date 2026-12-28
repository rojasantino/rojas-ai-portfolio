/**
 * ROJAS A // AUTONOMOUS SYSTEMS & AI PORTFOLIO
 * Main UI Controller: Blast Door Scroll Engine, 3D Heavyweight Project Slider,
 * 3D Flip Cards, Widescreen Landscape Toggle, and Web Audio Synthesizer.
 */

(function () {
    'use strict';

    // =========================================================================
    // 1. Web Audio API Sci-Fi Sound Synthesizer
    // =========================================================================
    let audioCtx = null;
    let soundEnabled = true;

    function initAudio() {
        if (!audioCtx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) {
                audioCtx = new AudioContext();
            }
        }
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    }

    const CyberAudio = {
        playClick: function () {
            if (!soundEnabled) return;
            initAudio();
            if (!audioCtx) return;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(900, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(350, audioCtx.currentTime + 0.04);
            gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.04);
        },

        playPing: function () {
            if (!soundEnabled) return;
            initAudio();
            if (!audioCtx) return;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(880, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(1760, audioCtx.currentTime + 0.12);
            gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.14);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.14);
        },

        playSuccess: function () {
            if (!soundEnabled) return;
            initAudio();
            if (!audioCtx) return;
            const now = audioCtx.currentTime;
            [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now + i * 0.05);
                gain.gain.setValueAtTime(0.09, now + i * 0.05);
                gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.14);
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start(now + i * 0.05);
                osc.stop(now + i * 0.05 + 0.14);
            });
        },

        playDoorLock: function () {
            if (!soundEnabled) return;
            initAudio();
            if (!audioCtx) return;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(140, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.22);
            gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.22);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.22);
        }
    };

    window.CyberAudio = CyberAudio;

    // Audio SFX Toggle Button
    const audioBtn = document.getElementById('audio-toggle-btn');
    const audioIcon = document.getElementById('audio-icon');
    const audioText = document.getElementById('audio-text');

    if (audioBtn) {
        audioBtn.addEventListener('click', () => {
            soundEnabled = !soundEnabled;
            if (soundEnabled) {
                audioIcon.textContent = '🔊';
                audioText.textContent = 'SFX: ON';
                CyberAudio.playPing();
            } else {
                audioIcon.textContent = '🔇';
                audioText.textContent = 'SFX: OFF';
            }
        });
    }

    // Attach click audio to buttons
    document.querySelectorAll('.cyber-btn, .filter-tab, .sim-mode-btn, .toolbar-btn, .slider-btn, .door-toggle-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            CyberAudio.playClick();
        });
    });

    // =========================================================================
    // 2. Widescreen Landscape Expansion Engine
    // Satisfies: "expand my screen do it clearly , allow what if needed"
    // =========================================================================
    const screenExpandBtn = document.getElementById('screen-expand-btn');
    const screenExpandText = document.getElementById('screen-expand-text');

    if (screenExpandBtn) {
        screenExpandBtn.addEventListener('click', () => {
            const isWide = document.body.classList.toggle('widescreen-mode');
            if (isWide) {
                if (screenExpandText) screenExpandText.textContent = 'STANDARD SCREEN';
                screenExpandBtn.classList.add('active');
            } else {
                if (screenExpandText) screenExpandText.textContent = 'EXPAND SCREEN';
                screenExpandBtn.classList.remove('active');
            }
            CyberAudio.playPing();
        });
    }

    // =========================================================================
    // 3. Scroll-Controlled Dual Blast Door & Layer Overlay Sequence
    // Doors start fully open, smoothly close as user scrolls down!
    // =========================================================================
    const doorLeft = document.getElementById('hero-door-left');
    const doorRight = document.getElementById('hero-door-right');
    const heroStage = document.getElementById('hero-stage');
    const btnToggleDoors = document.getElementById('btn-toggle-doors');
    let doorsManuallyClosed = false;
    let doorsLockedSoundPlayed = false;

    function handleDoorScroll() {
        if (!doorLeft || !doorRight || doorsManuallyClosed) return;

        const scrollY = window.scrollY;
        // Door progress ratio over first 420px of scroll
        const maxScroll = 420;
        const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

        // Left door glides from -100% to 0%
        // Right door glides from 100% to 0%
        const leftTranslate = -(1 - progress) * 100;
        const rightTranslate = (1 - progress) * 100;

        doorLeft.style.transform = `translateX(${leftTranslate}%)`;
        doorRight.style.transform = `translateX(${rightTranslate}%)`;

        // At 95% closure, trigger mechanical latch sound
        if (progress >= 0.95 && !doorsLockedSoundPlayed) {
            CyberAudio.playDoorLock();
            doorsLockedSoundPlayed = true;
        } else if (progress < 0.5) {
            doorsLockedSoundPlayed = false;
        }
    }

    window.addEventListener('scroll', handleDoorScroll, { passive: true });

    // Manual door toggle simulation button
    if (btnToggleDoors) {
        btnToggleDoors.addEventListener('click', () => {
            doorsManuallyClosed = !doorsManuallyClosed;
            if (doorsManuallyClosed) {
                doorLeft.style.transform = 'translateX(0)';
                doorRight.style.transform = 'translateX(0)';
                btnToggleDoors.querySelector('.door-btn-text').textContent = 'OPEN BLAST DOORS';
                CyberAudio.playDoorLock();
            } else {
                doorLeft.style.transform = 'translateX(-100%)';
                doorRight.style.transform = 'translateX(100%)';
                btnToggleDoors.querySelector('.door-btn-text').textContent = 'SIMULATE BLAST DOORS [CLICK OR SCROLL]';
                CyberAudio.playPing();
            }
        });
    }

    // =========================================================================
    // 4. Portrait 3D Parallax Tilt & Robotic Speech Bubble Smile Greeting
    // =========================================================================
    const portraitCard = document.getElementById('portrait-hud-card');
    const portraitImg = document.getElementById('rojas-portrait-img');
    const speechBubble = document.getElementById('hero-speech-bubble');

    if (portraitCard && portraitImg) {
        portraitCard.addEventListener('mousemove', (e) => {
            const rect = portraitCard.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            portraitImg.style.transform = `scale(1.04) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
        });

        portraitCard.addEventListener('mouseleave', () => {
            portraitImg.style.transform = '';
        });

        // Click on portrait to trigger smiling greeting celebration
        portraitCard.addEventListener('click', () => {
            CyberAudio.playSuccess();
            if (speechBubble) {
                const bubbleText = speechBubble.querySelector('.bubble-text');
                const bubbleSub = speechBubble.querySelector('.bubble-sub');
                if (bubbleText) bubbleText.textContent = "SMILE! READY FOR PRODUCTION.";
                if (bubbleSub) bubbleSub.textContent = "EMOTION: SMILE 100% CONFIRMED 😊";
                
                setTimeout(() => {
                    if (bubbleText) bubbleText.textContent = "HI! GOOD TO SEE YOU.";
                    if (bubbleSub) bubbleSub.textContent = "EXPRESSION: SMILE // ACTIVE 😊";
                }, 3500);
            }
        });
    }

    // =========================================================================
    // 5. Heavyweight 3D Projects Slider & 3D Flip Card Engine
    // =========================================================================
    const prevBtn = document.getElementById('slider-prev-btn');
    const nextBtn = document.getElementById('slider-next-btn');
    const currentNumEl = document.getElementById('slide-num-current');
    const activeTitleEl = document.getElementById('slider-active-title');
    const dots = document.querySelectorAll('.slider-dot');
    const projectCards = document.querySelectorAll('.project-card');

    let currentSlideIndex = 0;
    const totalSlides = projectCards.length;

    function updateSlider(index) {
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;
        currentSlideIndex = index;

        // Update counter & title
        if (currentNumEl) {
            currentNumEl.textContent = String(currentSlideIndex + 1).padStart(2, '0');
        }

        const activeCard = projectCards[currentSlideIndex];
        if (activeCard && activeTitleEl) {
            const title = activeCard.querySelector('.card-title');
            if (title) activeTitleEl.textContent = title.textContent;
        }

        // Highlight active dot
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlideIndex);
        });

        // Smooth scroll card into view on small screens / focus
        if (activeCard && window.innerWidth < 1200) {
            activeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            updateSlider(currentSlideIndex - 1);
            CyberAudio.playClick();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            updateSlider(currentSlideIndex + 1);
            CyberAudio.playClick();
        });
    }

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            updateSlider(i);
            CyberAudio.playClick();
        });
    });

    // 3D Flip Card Toggles
    document.querySelectorAll('.card-flip-toggle-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const targetId = btn.getAttribute('data-target');
            const card = document.getElementById(`project-${targetId}`);
            if (card) {
                card.classList.toggle('is-flipped');
                CyberAudio.playClick();
            }
        });
    });

    // Copy Git Clone Command to Clipboard
    document.querySelectorAll('.copy-clone-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const repoUrl = btn.getAttribute('data-repo');
            if (!repoUrl) return;

            const cloneCmd = `git clone ${repoUrl}`;
            try {
                await navigator.clipboard.writeText(cloneCmd);
                const btnText = btn.querySelector('.btn-text');
                if (btnText) {
                    const oldText = btnText.textContent;
                    btnText.textContent = 'COPIED! ✓';
                    btn.style.background = '#ffffff';
                    btn.style.color = '#000000';
                    CyberAudio.playSuccess();
                    setTimeout(() => {
                        btnText.textContent = oldText;
                        btn.style.background = '';
                        btn.style.color = '';
                    }, 2200);
                }
            } catch (err) {
                // Clipboard fallback
            }
        });
    });

    // Filter Category Tabs
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const filterValue = tab.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || (category && category.includes(filterValue))) {
                    card.style.display = 'block';
                    card.style.opacity = '1';
                } else {
                    card.style.display = 'none';
                    card.style.opacity = '0';
                }
            });
            CyberAudio.playClick();
        });
    });

    // =========================================================================
    // 6. Deep Telemetry & Project Inspection Modal Engine
    // =========================================================================
    const modal = document.getElementById('project-modal');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalCloseAction = document.getElementById('modal-close-action');
    const modalCategory = document.getElementById('modal-category');
    const modalCode = document.getElementById('modal-code');
    const modalContent = document.getElementById('modal-content');
    const modalRepoAction = document.getElementById('modal-repo-action');

    function closeModal() {
        if (modal) modal.classList.remove('active');
    }

    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modalCloseAction) modalCloseAction.addEventListener('click', closeModal);

    document.querySelectorAll('.btn-inspect-telemetry').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const projectId = btn.getAttribute('data-project-id');
            CyberAudio.playPing();

            try {
                const resp = await fetch(`/api/projects/${projectId}`);
                if (resp.ok) {
                    const data = await resp.json();
                    if (modalCategory) modalCategory.textContent = data.category_badge || 'AI SYSTEM';
                    if (modalCode) modalCode.textContent = data.status || 'OPERATIONAL';
                    if (modalRepoAction && data.github_url) {
                        modalRepoAction.href = data.github_url;
                    }

                    if (modalContent) {
                        modalContent.innerHTML = `
                            <h3 style="font-family: var(--font-heading); font-size: 1.3rem; margin-bottom: 0.5rem; color: #ffffff;">${data.title}</h3>
                            <p style="color: var(--silver-light); margin-bottom: 1.5rem; line-height: 1.6;">${data.summary}</p>
                            
                            <h4 style="font-family: var(--font-mono); font-size: 0.8rem; margin-bottom: 0.8rem; color: #ffffff;">ARCHITECTURAL HIGHLIGHTS:</h4>
                            <ul style="list-style: none; margin-bottom: 1.5rem;">
                                ${(data.highlights || []).map(h => `<li style="margin-bottom: 0.5rem; color: var(--silver-mid);"><span style="color: #ffffff;">▸</span> ${h}</li>`).join('')}
                            </ul>

                            <h4 style="font-family: var(--font-mono); font-size: 0.8rem; margin-bottom: 0.5rem; color: #ffffff;">LIVE TELEMETRY STREAM:</h4>
                            <pre style="background: #050608; border: 1px solid var(--border-subtle); padding: 1rem; border-radius: 4px; font-family: var(--font-mono); font-size: 0.75rem; color: #ffffff; overflow-x: auto;">${JSON.stringify(data.telemetry_sample || {}, null, 2)}</pre>
                        `;
                    }
                    if (modal) modal.classList.add('active');
                }
            } catch (err) {
                // Offline fallback
            }
        });
    });

    // =========================================================================
    // 7. Navigation ScrollSpy & Active Link Highlighting
    // =========================================================================
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    function updateActiveNav() {
        let currentId = 'hero-viewport';
        const scrollPosition = window.scrollY + 160;

        sections.forEach(sec => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
                currentId = sec.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${currentId}` || (currentId === 'hero-viewport' && href === '#hero')) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });

    // Mobile Navigation Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const cyberNav = document.getElementById('cyber-nav');
    if (mobileBtn && cyberNav) {
        mobileBtn.addEventListener('click', () => {
            const isFlex = cyberNav.style.display === 'flex';
            cyberNav.style.display = isFlex ? 'none' : 'flex';
            cyberNav.style.position = isFlex ? '' : 'absolute';
            cyberNav.style.top = '72px';
            cyberNav.style.left = '0';
            cyberNav.style.width = '100%';
            cyberNav.style.background = '#08090c';
            cyberNav.style.padding = '1.5rem';
            cyberNav.style.borderBottom = '1px solid var(--border-metallic)';
            const navList = cyberNav.querySelector('.nav-list');
            if (navList) navList.style.flexDirection = isFlex ? 'row' : 'column';
        });
    }

    // =========================================================================
    // 8. Real-Time Telemetry Polling via FastAPI /api/status
    // =========================================================================
    const telemetryPing = document.getElementById('telemetry-ping');
    const footerLatency = document.getElementById('footer-latency');

    async function pollTelemetry() {
        const start = performance.now();
        try {
            const resp = await fetch('/api/status');
            const latency = Math.round(performance.now() - start);
            if (resp.ok) {
                if (telemetryPing) telemetryPing.textContent = `${latency} ms`;
                if (footerLatency) footerLatency.textContent = `${latency}ms`;
            }
        } catch (e) {
            // Offline fallback
        }
    }
    setInterval(pollTelemetry, 4500);

    // =========================================================================
    // 9. Mission Commission Transmission Form Submission
    // =========================================================================
    const contactForm = document.getElementById('contact-transmission-form');
    const transmissionAck = document.getElementById('transmission-ack');

    if (contactForm && transmissionAck) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            CyberAudio.playPing();

            const formData = new FormData(contactForm);
            const payload = {
                name: formData.get('name'),
                email: formData.get('email'),
                subject: formData.get('subject'),
                mission_type: formData.get('mission_type') || 'Autonomous AI Inquiry',
                message: formData.get('message')
            };

            try {
                const resp = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                if (resp.ok) {
                    const data = await resp.json();
                    CyberAudio.playSuccess();
                    transmissionAck.style.display = 'block';
                    transmissionAck.innerHTML = `
                        <strong>✓ ENCRYPTED TRANSMISSION DISPATCHED</strong><br>
                        TRANSMISSION ID: <code>${data.transmission_id}</code><br>
                        TIME: ${data.timestamp}<br>
                        NOTIFICATION ROUTED TO: <code>rojasantino7@gmail.com</code>
                    `;
                    contactForm.reset();
                }
            } catch (err) {
                transmissionAck.style.display = 'block';
                transmissionAck.style.borderColor = '#ffaa00';
                transmissionAck.style.color = '#ffaa00';
                transmissionAck.textContent = `TRANSMISSION QUEUED (OFFLINE MODE) - PLEASE REACH DIRECTLY AT rojasantino7@gmail.com`;
            }
        });
    }

})();
