/**
 * ROJAS A // INTERACTIVE BIOMETRIC SENSOR & CRACKER PARTICLES CANVAS
 * Renders interactive holographic HUD reticles, facial recognition landmarks,
 * and high-tech mechanical spark/cracker particle explosions on click.
 */

(function () {
    'use strict';

    const canvas = document.getElementById('robot-hero-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const container = document.getElementById('portrait-image-wrapper') || canvas.parentElement;
    const coordsEl = document.getElementById('hero-coords');
    const targetBox = document.getElementById('hud-target-box');

    let width = 580;
    let height = 580;
    let dpr = window.devicePixelRatio || 1;

    function resizeCanvas() {
        const rect = container.getBoundingClientRect();
        width = rect.width || 580;
        height = rect.height || 580;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Mouse Tracking state
    let targetX = width / 2;
    let targetY = height / 2;
    let currentX = width / 2;
    let currentY = height / 2;
    let isHovering = false;
    let crackers = []; // Cracker / spark particle explosion on click

    container.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        targetX = e.clientX - rect.left;
        targetY = e.clientY - rect.top;
        isHovering = true;

        if (coordsEl) {
            coordsEl.textContent = `X: ${Math.round(targetX)} | Y: ${Math.round(targetY)}`;
        }

        if (targetBox) {
            targetBox.style.display = 'block';
            targetBox.style.left = `${targetX}px`;
            targetBox.style.top = `${targetY}px`;
            const dist = Math.round(Math.hypot(targetX - width / 2, targetY - height / 2));
            const distLabel = targetBox.querySelector('.target-dist');
            if (distLabel) distLabel.textContent = `RANGE: ${320 + dist}mm`;
        }
    });

    container.addEventListener('mouseleave', () => {
        isHovering = false;
        targetX = width / 2;
        targetY = height / 2;
        if (targetBox) targetBox.style.display = 'none';
    });

    // Spawn Cracker / Spark particle explosion on click
    container.addEventListener('click', (e) => {
        const rect = container.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        // Spawn 28 crackers sparks
        for (let i = 0; i < 28; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 2 + Math.random() * 6;
            crackers.push({
                x: clickX,
                y: clickY,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 1.0,
                decay: 0.02 + Math.random() * 0.03,
                size: 1.5 + Math.random() * 2.5,
                color: Math.random() > 0.4 ? '#ffffff' : '#c2c8d4'
            });
        }
    });

    let frame = 0;

    function render() {
        frame++;
        ctx.clearRect(0, 0, width, height);

        // Smooth damping
        const ease = 0.08;
        currentX += (targetX - currentX) * ease;
        currentY += (targetY - currentY) * ease;

        const centerX = width / 2;
        const centerY = height / 2;

        // 1. Rotating Monochromatic HUD Reticle Rings
        ctx.save();
        ctx.translate(centerX, centerY);

        // Outer rotating ring with dashes
        ctx.save();
        ctx.rotate(frame * 0.006);
        ctx.setLineDash([8, 14]);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, 190, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Inner counter-rotating ring
        ctx.save();
        ctx.rotate(-frame * 0.009);
        ctx.setLineDash([4, 20]);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, 160, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        ctx.restore(); // restore translation

        // 2. Interactive Precision Tracking Target Reticle at mouse position
        if (isHovering) {
            ctx.save();
            ctx.translate(currentX, currentY);

            ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
            ctx.lineWidth = 1.5;

            // Target crosshair brackets
            const bracketSize = 16;
            ctx.beginPath();
            // Top-Left bracket
            ctx.moveTo(-bracketSize, -bracketSize + 6);
            ctx.lineTo(-bracketSize, -bracketSize);
            ctx.lineTo(-bracketSize + 6, -bracketSize);
            // Top-Right bracket
            ctx.moveTo(bracketSize - 6, -bracketSize);
            ctx.lineTo(bracketSize, -bracketSize);
            ctx.lineTo(bracketSize, -bracketSize + 6);
            // Bottom-Left bracket
            ctx.moveTo(-bracketSize, bracketSize - 6);
            ctx.lineTo(-bracketSize, bracketSize);
            ctx.lineTo(-bracketSize + 6, bracketSize);
            // Bottom-Right bracket
            ctx.moveTo(bracketSize - 6, bracketSize);
            ctx.lineTo(bracketSize, bracketSize);
            ctx.lineTo(bracketSize, bracketSize - 6);
            ctx.stroke();

            // Center target dot
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(0, 0, 2, 0, Math.PI * 2);
            ctx.fill();

            // Connective laser trajectory line from center
            ctx.restore();

            ctx.save();
            ctx.setLineDash([4, 4]);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(currentX, currentY);
            ctx.stroke();
            ctx.restore();
        }

        // 3. Render High-Tech Cracker / Spark Particles
        for (let i = crackers.length - 1; i >= 0; i--) {
            const p = crackers[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.08; // subtle gravity
            p.life -= p.decay;

            if (p.life <= 0) {
                crackers.splice(i, 1);
                continue;
            }

            ctx.save();
            ctx.globalAlpha = p.life;
            ctx.fillStyle = p.color;
            ctx.shadowColor = '#ffffff';
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        requestAnimationFrame(render);
    }

    render();
})();
