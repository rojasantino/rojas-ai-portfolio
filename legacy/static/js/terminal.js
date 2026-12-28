/**
 * ROJAS A // INTERACTIVE CYBER CLI TERMINAL
 * Real-time command-line interface with API routing, system diagnostics,
 * repository lookup, and direct contact protocol.
 */

(function () {
    'use strict';

    const termScreen = document.getElementById('terminal-screen');
    const termInput = document.getElementById('terminal-input');
    const termHistory = document.getElementById('terminal-history');
    if (!termScreen || !termInput) return;

    let historyLog = [];
    let historyIndex = -1;

    function appendLine(html, className = '') {
        const line = document.createElement('div');
        line.className = `terminal-line ${className}`;
        line.innerHTML = html;
        termHistory.appendChild(line);
        termScreen.scrollTop = termScreen.scrollHeight;
    }

    function escapeHtml(str) {
        return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    async function handleCommand(cmdRaw) {
        const cmdTrimmed = cmdRaw.trim();
        if (!cmdTrimmed) return;

        historyLog.push(cmdTrimmed);
        historyIndex = historyLog.length;

        // Echo command
        appendLine(`<span class="terminal-prompt">rojas@autonomous-core:~#</span> ${escapeHtml(cmdTrimmed)}`, 'term-cmd-echo');

        if (window.CyberAudio) window.CyberAudio.playClick();

        const parts = cmdTrimmed.split(' ');
        const mainCmd = parts[0].toLowerCase();
        const args = parts.slice(1);

        switch (mainCmd) {
            case 'help':
                appendLine(`
<span class="term-output-info">Available ROJAS CLI Commands:</span>
  <span class="cmd-highlight">help</span>               - Display available commands
  <span class="cmd-highlight">projects / repos</span>   - List all 5 active public Python repositories
  <span class="cmd-highlight">whoami</span>             - Display lead engineer dossier & contacts
  <span class="cmd-highlight">status</span>             - Query live system telemetry & multi-agent runtime
  <span class="cmd-highlight">solve &lt;x&gt; &lt;y&gt;</span>        - Solve 3-DOF inverse kinematics for (X, Y) mm
  <span class="cmd-highlight">contact</span>            - Open direct email transmission to rojasantino7@gmail.com
  <span class="cmd-highlight">github</span>             - View GitHub profile link (rojasantino)
  <span class="cmd-highlight">linkedin</span>           - View LinkedIn profile link
  <span class="cmd-highlight">ping</span>               - Measure server round-trip latency
  <span class="cmd-highlight">clear</span>              - Clear terminal display buffer
                `);
                break;

            case 'whoami':
                appendLine(`
<span class="term-output-success">OPERATIVE DOSSIER // ROJAS A (ROJAS ANTINO)</span>
--------------------------------------------------
ROLE:           Autonomous Systems & AI Engineer
FOCUS:          Multi-Agent Systems • Document RAG • Vision NLP • Explainable AI • Production MLOps
EMAIL:          <a href="mailto:rojasantino7@gmail.com" style="color: #ffffff; text-decoration: underline;">rojasantino7@gmail.com</a>
GITHUB:         <a href="https://github.com/rojasantino" target="_blank" style="color: #ffffff; text-decoration: underline;">https://github.com/rojasantino</a>
LINKEDIN:       <a href="https://www.linkedin.com/in/rojas-a-a33bb5259" target="_blank" style="color: #ffffff; text-decoration: underline;">linkedin.com/in/rojas-a-a33bb5259</a>
STATUS:         MULTI-AGENT RUNTIME ONLINE (100% Deterministic)
                `);
                break;

            case 'projects':
            case 'repos':
                appendLine('<span class="term-output-info">Querying 5 Active Public Python Repositories...</span>');
                try {
                    const resp = await fetch('/api/projects');
                    const data = await resp.json();
                    let html = '<table class="terminal-table"><tr><th>REPO NAME</th><th>CATEGORY</th><th>STARS</th></tr>';
                    data.projects.forEach(p => {
                        html += `<tr><td><a href="${p.github_url}" target="_blank" style="color:#ffffff;">${p.repo_name || p.id}</a></td><td>${p.category_badge}</td><td>★ ${p.stars || '1'}</td></tr>`;
                    });
                    html += '</table>';
                    appendLine(html);
                } catch (e) {
                    appendLine('<span class="term-output-error">ERROR: Registry unavailable.</span>');
                }
                break;

            case 'status':
                appendLine('<span class="term-output-info">Querying FastAPI Telemetry Endpoint /api/status...</span>');
                try {
                    const resp = await fetch('/api/status');
                    if (!resp.ok) throw new Error('API offline');
                    const d = await resp.json();
                    appendLine(`
<table class="terminal-table">
  <tr><th>SUBSYSTEM</th><th>VALUE</th><th>INTEGRITY</th></tr>
  <tr><td>RUNTIME MESH</td><td>MULTI-AGENT SUPERVISOR</td><td><span class="term-output-success">ONLINE</span></td></tr>
  <tr><td>ACTIVE AGENTS</td><td>${d.active_nodes || 18}</td><td><span class="term-output-success">OPTIMAL</span></td></tr>
  <tr><td>EVENT LATENCY</td><td>&lt; 15 ms</td><td><span class="term-output-success">REAL-TIME</span></td></tr>
  <tr><td>CPU UTILIZATION</td><td>${d.cpu_load_pct}%</td><td><span class="term-output-info">NORMAL</span></td></tr>
  <tr><td>UPTIME</td><td>${d.uptime_seconds}s</td><td><span class="term-output-info">RUNNING</span></td></tr>
</table>
                    `);
                } catch (e) {
                    appendLine(`<span class="term-output-error">ERROR: Failed to contact telemetry node.</span>`);
                }
                break;

            case 'contact':
                appendLine(`
<span class="term-output-success">INITIALIZING TRANSMISSION PROTOCOL...</span>
Direct Email: <a href="mailto:rojasantino7@gmail.com" style="color: #ffffff; text-decoration: underline;">rojasantino7@gmail.com</a>
Opening your email client now...
                `);
                window.location.href = 'mailto:rojasantino7@gmail.com';
                break;

            case 'github':
                appendLine('Redirecting to <a href="https://github.com/rojasantino" target="_blank" style="color:#ffffff;">https://github.com/rojasantino</a>');
                window.open('https://github.com/rojasantino', '_blank');
                break;

            case 'linkedin':
                appendLine('Redirecting to <a href="https://www.linkedin.com/in/rojas-a-a33bb5259" target="_blank" style="color:#ffffff;">LinkedIn Profile</a>');
                window.open('https://www.linkedin.com/in/rojas-a-a33bb5259', '_blank');
                break;

            case 'solve':
                if (args.length < 2) {
                    appendLine('<span class="term-output-warn">USAGE: solve &lt;target_x_mm&gt; &lt;target_y_mm&gt; (e.g. solve 320 280)</span>');
                    return;
                }
                const tx = parseFloat(args[0]);
                const ty = parseFloat(args[1]);
                if (isNaN(tx) || isNaN(ty)) {
                    appendLine('<span class="term-output-error">ERROR: Invalid numerical coordinates.</span>');
                    return;
                }
                appendLine(`<span class="term-output-info">Calling Python Analytical Screw-Theory Solver for (${tx}, ${ty})...</span>`);
                try {
                    const resp = await fetch('/api/kinematics/solve', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ target_x: tx, target_y: ty, target_angle_deg: 0.0 })
                    });
                    const res = await resp.json();
                    if (res.is_reachable) {
                        appendLine(`
<span class="term-output-success">✓ KINEMATIC SOLUTION CONVERGED</span>
θ1 (Base):  ${res.joint_angles_deg[0]}° (${res.joint_angles_rad[0]} rad)
θ2 (Elbow): ${res.joint_angles_deg[1]}° (${res.joint_angles_rad[1]} rad)
θ3 (Wrist): ${res.joint_angles_deg[2]}° (${res.joint_angles_rad[2]} rad)
End-Effector Error: ${res.end_effector_error_mm} mm
                        `);
                    } else {
                        appendLine(`<span class="term-output-warn">⚠️ TARGET (${tx}, ${ty}) OUT OF WORKSPACE REACH. Clamped to nearest boundary.</span>`);
                    }
                } catch (e) {
                    appendLine('<span class="term-output-error">ERROR: Solver call failed.</span>');
                }
                break;

            case 'ping':
                const t0 = performance.now();
                try {
                    await fetch('/api/status');
                    const ms = Math.round(performance.now() - t0);
                    appendLine(`<span class="term-output-success">PONG // Round-trip time: ${ms} ms</span>`);
                } catch (e) {
                    appendLine('<span class="term-output-error">PING TIMEOUT</span>');
                }
                break;

            case 'clear':
                termHistory.innerHTML = '';
                break;

            default:
                appendLine(`<span class="term-output-error">Command not recognized: '${escapeHtml(mainCmd)}'. Type 'help' for command list.</span>`);
                break;
        }
    }

    termInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const cmd = termInput.value;
            termInput.value = '';
            handleCommand(cmd);
        } else if (e.key === 'ArrowUp') {
            if (historyLog.length > 0 && historyIndex > 0) {
                historyIndex--;
                termInput.value = historyLog[historyIndex];
            }
        } else if (e.key === 'ArrowDown') {
            if (historyIndex < historyLog.length - 1) {
                historyIndex++;
                termInput.value = historyLog[historyIndex];
            } else {
                historyIndex = historyLog.length;
                termInput.value = '';
            }
        }
    });

    // Quick Command Buttons
    document.querySelectorAll('.quick-cmd-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const cmd = chip.getAttribute('data-cmd');
            if (cmd) {
                if (cmd === 'clear') {
                    termHistory.innerHTML = '';
                } else {
                    handleCommand(cmd);
                }
            }
        });
    });

})();
