/**
 * ROJAS A // INTERACTIVE KINEMATICS & SENSOR SUITE
 * Real-time 3-DOF Robot Arm Inverse Kinematics, LiDAR Simulation, and FastAPI Integration.
 * Strictly Black, Gray, and Silver Cybernetic Styling.
 */

(function () {
    'use strict';

    const canvas = document.getElementById('kinematics-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const container = canvas.parentElement;

    // UI Elements
    const gaugeT1 = document.getElementById('gauge-val-t1');
    const gaugeT2 = document.getElementById('gauge-val-t2');
    const gaugeT3 = document.getElementById('gauge-val-t3');
    const radT1 = document.getElementById('gauge-rad-t1');
    const radT2 = document.getElementById('gauge-rad-t2');
    const radT3 = document.getElementById('gauge-rad-t3');
    const barT1 = document.getElementById('gauge-bar-t1');
    const barT2 = document.getElementById('gauge-bar-t2');
    const barT3 = document.getElementById('gauge-bar-t3');

    const sliderX = document.getElementById('slider-target-x');
    const sliderY = document.getElementById('slider-target-y');
    const inputX = document.getElementById('input-target-x');
    const inputY = document.getElementById('input-target-y');
    const alertBanner = document.getElementById('reach-alert-banner');
    const serverJson = document.getElementById('server-json-output');
    const btnVerify = document.getElementById('btn-verify-fastapi');

    const modeArmBtn = document.getElementById('mode-arm-btn');
    const modeLidarBtn = document.getElementById('mode-lidar-btn');
    const btnHome = document.getElementById('btn-reset-arm');
    const btnTraj = document.getElementById('btn-traj-circle');
    const btnGrid = document.getElementById('btn-toggle-grid');

    // Canvas scaling
    let width = 680;
    let height = 480;
    let dpr = window.devicePixelRatio || 1;

    function resize() {
        const rect = container.getBoundingClientRect();
        width = rect.width || 680;
        height = rect.height || 480;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);
    }
    resize();
    window.addEventListener('resize', resize);

    // Robot Arm Parameters (in mm)
    const L1 = 180;
    const L2 = 140;
    const L3 = 80;
    const MAX_REACH = L1 + L2 + L3;
    const MIN_REACH = Math.abs(L1 - L2);
    const SCALE = 0.85;

    function getOrigin() {
        return { x: width * 0.45, y: height * 0.78 };
    }

    // Kinematic State
    let theta1 = 0.785;  // Base (rad)
    let theta2 = -1.047; // Elbow (rad)
    let theta3 = 0.262;  // Wrist (rad)
    let isReachable = true;

    let targetWorldX = 320;
    let targetWorldY = 280;

    let isDragging = false;
    let currentMode = 'arm';
    let trajRunning = false;
    let trajTime = 0;
    let showGrid = true;
    let lidarAngle = 0;

    function canvasToWorld(cx, cy) {
        const origin = getOrigin();
        return {
            x: Math.round((cx - origin.x) / SCALE),
            y: Math.round((origin.y - cy) / SCALE)
        };
    }

    function worldToCanvas(wx, wy) {
        const origin = getOrigin();
        return {
            x: origin.x + wx * SCALE,
            y: origin.y - wy * SCALE
        };
    }

    function solveIK(tx, ty) {
        const r = Math.hypot(tx, ty);
        let reachable = true;
        let clampedX = tx;
        let clampedY = ty;

        if (r > MAX_REACH) {
            reachable = false;
            clampedX = (tx / r) * (MAX_REACH - 2);
            clampedY = (ty / r) * (MAX_REACH - 2);
        } else if (r < MIN_REACH + 10) {
            reachable = false;
            clampedX = (tx / r) * (MIN_REACH + 10);
            clampedY = (ty / r) * (MIN_REACH + 10);
        }

        const phi = Math.atan2(clampedY, clampedX);
        const wristX = clampedX - L3 * Math.cos(phi);
        const wristY = clampedY - L3 * Math.sin(phi);

        const rWrist = Math.hypot(wristX, wristY);
        const cosAngle2 = (rWrist * rWrist - L1 * L1 - L2 * L2) / (2 * L1 * L2);
        const safeCos2 = Math.max(-1.0, Math.min(1.0, cosAngle2));

        const t2 = -Math.acos(safeCos2);
        const alpha = Math.atan2(wristY, wristX);
        const beta = Math.atan2(L2 * Math.sin(t2), L1 + L2 * Math.cos(t2));
        const t1 = alpha - beta;
        const t3 = phi - (t1 + t2);

        return { t1, t2, t3, reachable };
    }

    function updateTelemetryUI() {
        const deg1 = (theta1 * 180 / Math.PI).toFixed(1);
        const deg2 = (theta2 * 180 / Math.PI).toFixed(1);
        const deg3 = (theta3 * 180 / Math.PI).toFixed(1);

        if (gaugeT1) gaugeT1.textContent = `${deg1}°`;
        if (gaugeT2) gaugeT2.textContent = `${deg2}°`;
        if (gaugeT3) gaugeT3.textContent = `${deg3}°`;

        if (radT1) radT1.textContent = `${theta1.toFixed(3)} rad`;
        if (radT2) radT2.textContent = `${theta2.toFixed(3)} rad`;
        if (radT3) radT3.textContent = `${theta3.toFixed(3)} rad`;

        if (barT1) barT1.style.width = `${Math.min(100, Math.max(0, ((parseFloat(deg1) + 180) / 360) * 100))}%`;
        if (barT2) barT2.style.width = `${Math.min(100, Math.max(0, ((parseFloat(deg2) + 150) / 300) * 100))}%`;
        if (barT3) barT3.style.width = `${Math.min(100, Math.max(0, ((parseFloat(deg3) + 180) / 360) * 100))}%`;

        if (sliderX && !isDragging) sliderX.value = targetWorldX;
        if (sliderY && !isDragging) sliderY.value = targetWorldY;
        if (inputX && !isDragging) inputX.value = targetWorldX;
        if (inputY && !isDragging) inputY.value = targetWorldY;

        if (alertBanner) {
            alertBanner.style.display = isReachable ? 'none' : 'block';
        }
    }

    function setTarget(wx, wy) {
        targetWorldX = wx;
        targetWorldY = wy;
        const sol = solveIK(targetWorldX, targetWorldY);
        theta1 = sol.t1;
        theta2 = sol.t2;
        theta3 = sol.t3;
        isReachable = sol.reachable;
        updateTelemetryUI();
    }

    // Canvas Event Listeners
    canvas.addEventListener('mousedown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const targetPos = worldToCanvas(targetWorldX, targetWorldY);
        const dist = Math.hypot(mouseX - targetPos.x, mouseY - targetPos.y);

        if (dist < 40) {
            isDragging = true;
            if (window.CyberAudio) window.CyberAudio.playClick();
        }
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const rect = canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const world = canvasToWorld(mouseX, mouseY);
        setTarget(world.x, Math.max(0, world.y));
    });

    window.addEventListener('mouseup', () => {
        isDragging = false;
    });

    // Touch Support
    canvas.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) {
            const rect = canvas.getBoundingClientRect();
            const touch = e.touches[0];
            const mouseX = touch.clientX - rect.left;
            const mouseY = touch.clientY - rect.top;
            const targetPos = worldToCanvas(targetWorldX, targetWorldY);
            if (Math.hypot(mouseX - targetPos.x, mouseY - targetPos.y) < 50) {
                isDragging = true;
            }
        }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
        if (!isDragging || e.touches.length !== 1) return;
        const rect = canvas.getBoundingClientRect();
        const touch = e.touches[0];
        const world = canvasToWorld(touch.clientX - rect.left, touch.clientY - rect.top);
        setTarget(world.x, Math.max(0, world.y));
    }, { passive: true });

    window.addEventListener('touchend', () => { isDragging = false; });

    // Slider Controls
    if (sliderX) {
        sliderX.addEventListener('input', (e) => {
            setTarget(parseInt(e.target.value), targetWorldY);
        });
    }
    if (sliderY) {
        sliderY.addEventListener('input', (e) => {
            setTarget(targetWorldX, parseInt(e.target.value));
        });
    }
    if (inputX) {
        inputX.addEventListener('change', (e) => {
            setTarget(parseInt(e.target.value) || 0, targetWorldY);
        });
    }
    if (inputY) {
        inputY.addEventListener('change', (e) => {
            setTarget(targetWorldX, parseInt(e.target.value) || 0);
        });
    }

    // Mode Buttons
    if (modeArmBtn && modeLidarBtn) {
        modeArmBtn.addEventListener('click', () => {
            currentMode = 'arm';
            modeArmBtn.classList.add('active');
            modeLidarBtn.classList.remove('active');
        });
        modeLidarBtn.addEventListener('click', () => {
            currentMode = 'lidar';
            modeLidarBtn.classList.add('active');
            modeArmBtn.classList.remove('active');
        });
    }

    // Reset Home Pose
    if (btnHome) {
        btnHome.addEventListener('click', () => {
            trajRunning = false;
            setTarget(320, 280);
        });
    }

    // Trajectory Demo
    if (btnTraj) {
        btnTraj.addEventListener('click', () => {
            trajRunning = !trajRunning;
            btnTraj.textContent = trajRunning ? 'STOP DEMO' : 'TRAJECTORY DEMO';
        });
    }

    // Grid Toggle
    if (btnGrid) {
        btnGrid.addEventListener('click', () => {
            showGrid = !showGrid;
            btnGrid.textContent = showGrid ? 'GRID: ON' : 'GRID: OFF';
        });
    }

    // FastAPI Analytical Screw-Theory Solver Verification
    if (btnVerify) {
        btnVerify.addEventListener('click', async () => {
            if (serverJson) {
                serverJson.textContent = 'CALLING FASTAPI ANALYTICAL SOLVER (/api/kinematics/solve)...';
            }
            try {
                const resp = await fetch('/api/kinematics/solve', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        target_x: targetWorldX,
                        target_y: targetWorldY,
                        target_angle_deg: 0.0,
                        link_lengths: [L1, L2, L3]
                    })
                });
                const data = await resp.json();
                if (serverJson) {
                    serverJson.textContent = JSON.stringify({
                        status: "VERIFIED_BY_FASTAPI",
                        endpoint: "POST /api/kinematics/solve",
                        server_result: data
                    }, null, 2);
                }
                if (window.CyberAudio) window.CyberAudio.playSuccess();
            } catch (err) {
                if (serverJson) {
                    serverJson.textContent = JSON.stringify({
                        error: "REQUEST_FAILED",
                        message: err.message
                    }, null, 2);
                }
            }
        });
    }

    // Canvas Animation Loop in Strict Black & Gray Monochrome
    function draw() {
        ctx.clearRect(0, 0, width, height);
        const origin = getOrigin();

        // 1. Grid
        if (showGrid) {
            ctx.save();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
            ctx.lineWidth = 1;
            const gridSize = 40;
            for (let x = 0; x < width; x += gridSize) {
                ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
            }
            for (let y = 0; y < height; y += gridSize) {
                ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
            }
            ctx.restore();
        }

        // Trajectory Demo
        if (trajRunning) {
            trajTime += 0.03;
            targetWorldX = 260 + 90 * Math.cos(trajTime);
            targetWorldY = 240 + 70 * Math.sin(trajTime * 2);
            const sol = solveIK(targetWorldX, targetWorldY);
            theta1 = sol.t1;
            theta2 = sol.t2;
            theta3 = sol.t3;
            isReachable = sol.reachable;
            updateTelemetryUI();
        }

        if (currentMode === 'arm') {
            // Workspace Envelope
            ctx.save();
            ctx.setLineDash([4, 6]);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(origin.x, origin.y, MAX_REACH * SCALE, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();

            // Forward Kinematics Positions
            const j0 = origin;
            const j1 = {
                x: j0.x + L1 * SCALE * Math.cos(theta1),
                y: j0.y - L1 * SCALE * Math.sin(theta1)
            };
            const j2 = {
                x: j1.x + L2 * SCALE * Math.cos(theta1 + theta2),
                y: j1.y - L2 * SCALE * Math.sin(theta1 + theta2)
            };
            const ee = {
                x: j2.x + L3 * SCALE * Math.cos(theta1 + theta2 + theta3),
                y: j2.y - L3 * SCALE * Math.sin(theta1 + theta2 + theta3)
            };

            // Pedestal
            ctx.fillStyle = '#111317';
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.fillRect(j0.x - 30, j0.y, 60, 22);
            ctx.strokeRect(j0.x - 30, j0.y, 60, 22);

            // Arm Links
            function drawLink(p1, p2, width, color) {
                ctx.save();
                ctx.strokeStyle = color;
                ctx.lineWidth = width;
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();

                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = width * 0.2;
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
                ctx.restore();
            }

            drawLink(j0, j1, 14, '#242730');
            drawLink(j1, j2, 10, '#383d4a');
            drawLink(j2, ee, 7, '#d1d5db');

            // Joints
            function drawJoint(p, radius, label) {
                ctx.save();
                ctx.fillStyle = '#0a0b0e';
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = '#ffffff';
                ctx.beginPath();
                ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
                ctx.fill();

                if (label) {
                    ctx.font = '10px "JetBrains Mono"';
                    ctx.fillStyle = '#9ca3af';
                    ctx.fillText(label, p.x + radius + 4, p.y + 3);
                }
                ctx.restore();
            }

            drawJoint(j0, 12, 'J1 (Base)');
            drawJoint(j1, 10, 'J2 (Elbow)');
            drawJoint(j2, 8, 'J3 (Wrist)');

            // End Effector Gripper
            ctx.save();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(ee.x, ee.y, 6, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();

            // Target Node
            const targetPos = worldToCanvas(targetWorldX, targetWorldY);
            ctx.save();
            ctx.strokeStyle = isReachable ? '#ffffff' : '#ff4444';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(targetPos.x, targetPos.y, 14, 0, Math.PI * 2);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(targetPos.x - 20, targetPos.y); ctx.lineTo(targetPos.x + 20, targetPos.y);
            ctx.moveTo(targetPos.x, targetPos.y - 20); ctx.lineTo(targetPos.x, targetPos.y + 20);
            ctx.stroke();

            ctx.font = '11px "JetBrains Mono"';
            ctx.fillStyle = isReachable ? '#ffffff' : '#ff4444';
            ctx.fillText(`TARGET [${targetWorldX}, ${targetWorldY}]`, targetPos.x + 18, targetPos.y - 6);
            ctx.restore();

        } else if (currentMode === 'lidar') {
            // LiDAR Simulation
            lidarAngle += 0.05;
            const originLidar = { x: width / 2, y: height / 2 };

            ctx.save();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
            ctx.lineWidth = 1;
            for (let r = 50; r <= 220; r += 50) {
                ctx.beginPath();
                ctx.arc(originLidar.x, originLidar.y, r, 0, Math.PI * 2);
                ctx.stroke();
            }

            const sweepGrad = ctx.createRadialGradient(originLidar.x, originLidar.y, 5, originLidar.x, originLidar.y, 220);
            sweepGrad.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
            sweepGrad.addColorStop(1, 'rgba(255, 255, 255, 0.0)');

            ctx.fillStyle = sweepGrad;
            ctx.beginPath();
            ctx.moveTo(originLidar.x, originLidar.y);
            ctx.arc(originLidar.x, originLidar.y, 220, lidarAngle - 0.35, lidarAngle);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = '#0a0b0e';
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(originLidar.x, originLidar.y, 16, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            const obstacles = [
                { dist: 120, angle: 0.8 },
                { dist: 180, angle: 2.2 },
                { dist: 90, angle: 3.7 },
                { dist: 160, angle: 5.1 }
            ];

            obstacles.forEach(obs => {
                const ox = originLidar.x + obs.dist * Math.cos(obs.angle);
                const oy = originLidar.y + obs.dist * Math.sin(obs.angle);
                ctx.fillStyle = '#ffffff';
                ctx.shadowColor = '#ffffff';
                ctx.shadowBlur = 8;
                ctx.beginPath();
                ctx.arc(ox, oy, 4, 0, Math.PI * 2);
                ctx.fill();
            });

            ctx.restore();
        }

        requestAnimationFrame(draw);
    }

    const initialSol = solveIK(targetWorldX, targetWorldY);
    theta1 = initialSol.t1;
    theta2 = initialSol.t2;
    theta3 = initialSol.t3;
    updateTelemetryUI();

    draw();

})();
