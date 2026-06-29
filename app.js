/**
 * app.js
 * Arknights: Endfield Motived Telemetry Visualization & Simulator
 * Features: Client-side Response Surface Methodology (RSM) fitting,
 * 3D Interactive Plotting via Plotly, Mininet Console Simulator,
 * and Live Configuration Slider Predictions.
 */

// --- Default Box-Behnken Design Dataset ---
// Based on realistic network measurements with some minor experimental variation
const DEFAULT_BBD_DATA = [
    { Run: 1,  Shaping_Rate_Coded: -1, Burst_Size_Coded: -1, Polling_Interval_Coded:  0, Shaping_Rate_Mbps: 10,  Burst_Size_KB: 10,  Polling_Interval_Sec: 5.5, Switch_CPU_Pct: 5.4,  Telemetry_Accuracy_Pct: 92.3, Induced_Latency_Ms: 45.2 },
    { Run: 2,  Shaping_Rate_Coded:  1, Burst_Size_Coded: -1, Polling_Interval_Coded:  0, Shaping_Rate_Mbps: 100, Burst_Size_KB: 10,  Polling_Interval_Sec: 5.5, Switch_CPU_Pct: 22.1, Telemetry_Accuracy_Pct: 95.8, Induced_Latency_Ms: 2.1  },
    { Run: 3,  Shaping_Rate_Coded: -1, Burst_Size_Coded:  1, Polling_Interval_Coded:  0, Shaping_Rate_Mbps: 10,  Burst_Size_KB: 200, Polling_Interval_Sec: 5.5, Switch_CPU_Pct: 5.9,  Telemetry_Accuracy_Pct: 90.1, Induced_Latency_Ms: 65.8 },
    { Run: 4,  Shaping_Rate_Coded:  1, Burst_Size_Coded:  1, Polling_Interval_Coded:  0, Shaping_Rate_Mbps: 100, Burst_Size_KB: 200, Polling_Interval_Sec: 5.5, Switch_CPU_Pct: 23.4, Telemetry_Accuracy_Pct: 91.5, Induced_Latency_Ms: 3.5  },
    { Run: 5,  Shaping_Rate_Coded: -1, Burst_Size_Coded:  0, Polling_Interval_Coded: -1, Shaping_Rate_Mbps: 10,  Burst_Size_KB: 105, Polling_Interval_Sec: 1.0, Switch_CPU_Pct: 9.8,  Telemetry_Accuracy_Pct: 98.7, Induced_Latency_Ms: 51.4 },
    { Run: 6,  Shaping_Rate_Coded:  1, Burst_Size_Coded:  0, Polling_Interval_Coded: -1, Shaping_Rate_Mbps: 100, Burst_Size_KB: 105, Polling_Interval_Sec: 1.0, Switch_CPU_Pct: 28.5, Telemetry_Accuracy_Pct: 99.4, Induced_Latency_Ms: 2.5  },
    { Run: 7,  Shaping_Rate_Coded: -1, Burst_Size_Coded:  0, Polling_Interval_Coded:  1, Shaping_Rate_Mbps: 10,  Burst_Size_KB: 105, Polling_Interval_Sec: 10.0, Switch_CPU_Pct: 4.1,  Telemetry_Accuracy_Pct: 75.2, Induced_Latency_Ms: 52.1 },
    { Run: 8,  Shaping_Rate_Coded:  1, Burst_Size_Coded:  0, Polling_Interval_Coded:  1, Shaping_Rate_Mbps: 100, Burst_Size_KB: 105, Polling_Interval_Sec: 10.0, Switch_CPU_Pct: 20.8, Telemetry_Accuracy_Pct: 80.6, Induced_Latency_Ms: 2.8  },
    { Run: 9,  Shaping_Rate_Coded:  0, Burst_Size_Coded: -1, Polling_Interval_Coded: -1, Shaping_Rate_Mbps: 55,  Burst_Size_KB: 10,  Polling_Interval_Sec: 1.0, Switch_CPU_Pct: 18.2, Telemetry_Accuracy_Pct: 98.9, Induced_Latency_Ms: 8.5  },
    { Run: 10, Shaping_Rate_Coded:  0, Burst_Size_Coded:  1, Polling_Interval_Coded: -1, Shaping_Rate_Mbps: 55,  Burst_Size_KB: 200, Polling_Interval_Sec: 1.0, Switch_CPU_Pct: 19.5, Telemetry_Accuracy_Pct: 95.4, Induced_Latency_Ms: 14.2 },
    { Run: 11, Shaping_Rate_Coded:  0, Burst_Size_Coded: -1, Polling_Interval_Coded:  1, Shaping_Rate_Mbps: 55,  Burst_Size_KB: 10,  Polling_Interval_Sec: 10.0, Switch_CPU_Pct: 12.1, Telemetry_Accuracy_Pct: 82.3, Induced_Latency_Ms: 8.9  },
    { Run: 12, Shaping_Rate_Coded:  0, Burst_Size_Coded:  1, Polling_Interval_Coded:  1, Shaping_Rate_Mbps: 55,  Burst_Size_KB: 200, Polling_Interval_Sec: 10.0, Switch_CPU_Pct: 13.4, Telemetry_Accuracy_Pct: 78.1, Induced_Latency_Ms: 14.8 },
    { Run: 13, Shaping_Rate_Coded:  0, Burst_Size_Coded:  0, Polling_Interval_Coded:  0, Shaping_Rate_Mbps: 55,  Burst_Size_KB: 105, Polling_Interval_Sec: 5.5, Switch_CPU_Pct: 14.5, Telemetry_Accuracy_Pct: 89.8, Induced_Latency_Ms: 11.2 },
    { Run: 14, Shaping_Rate_Coded:  0, Burst_Size_Coded:  0, Polling_Interval_Coded:  0, Shaping_Rate_Mbps: 55,  Burst_Size_KB: 105, Polling_Interval_Sec: 5.5, Switch_CPU_Pct: 14.7, Telemetry_Accuracy_Pct: 90.2, Induced_Latency_Ms: 10.9 },
    { Run: 15, Shaping_Rate_Coded:  0, Burst_Size_Coded:  0, Polling_Interval_Coded:  0, Shaping_Rate_Mbps: 55,  Burst_Size_KB: 105, Polling_Interval_Sec: 5.5, Switch_CPU_Pct: 14.2, Telemetry_Accuracy_Pct: 89.5, Induced_Latency_Ms: 11.5 }
];

let currentDataset = [...DEFAULT_BBD_DATA];
let fittedModels = {
    Switch_CPU_Pct: [],
    Telemetry_Accuracy_Pct: [],
    Induced_Latency_Ms: []
};

// Currently selected response variable for the 3D surface plot
let selectedResponse = 'Switch_CPU_Pct';

// --- Linear Algebra / Regression Solver ---

function transpose(M) {
    return M[0].map((_, i) => M.map(row => row[i]));
}

function multiply(A, B) {
    const m = A.length, n = A[0].length, p = B[0].length;
    const C = Array(m).fill(0).map(() => Array(p).fill(0));
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < p; j++) {
            let sum = 0;
            for (let k = 0; k < n; k++) {
                sum += A[i][k] * B[k][j];
            }
            C[i][j] = sum;
        }
    }
    return C;
}

function solveLinearSystem(A, B) {
    const n = A.length;
    const M = A.map((row, i) => [...row, B[i][0]]);
    
    for (let i = 0; i < n; i++) {
        let maxRow = i;
        for (let k = i + 1; k < n; k++) {
            if (Math.abs(M[k][i]) > Math.abs(M[maxRow][i])) {
                maxRow = k;
            }
        }
        
        const temp = M[i];
        M[i] = M[maxRow];
        M[maxRow] = temp;
        
        if (Math.abs(M[i][i]) < 1e-12) {
            return null; // Singular matrix
        }
        
        for (let k = i + 1; k < n; k++) {
            const factor = M[k][i] / M[i][i];
            for (let j = i; j <= n; j++) {
                M[k][j] -= factor * M[i][j];
            }
        }
    }
    
    const x = Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        let sum = 0;
        for (let j = i + 1; j < n; j++) {
            sum += M[i][j] * x[j];
        }
        x[i] = (M[i][n] - sum) / M[i][i];
    }
    
    return x.map(val => [val]);
}

function getDesignRow(x1, x2, x3) {
    return [
        1,          // Intercept
        x1,         // X1
        x2,         // X2
        x3,         // X3
        x1 * x1,    // X1^2
        x2 * x2,    // X2^2
        x3 * x3,    // X3^2
        x1 * x2,    // X1 * X2
        x1 * x3,    // X1 * X3
        x2 * x3     // X2 * X3
    ];
}

function fitRSM(data, responseKey) {
    const X = [];
    const Y = [];
    data.forEach(row => {
        const x1 = row.Shaping_Rate_Coded;
        const x2 = row.Burst_Size_Coded;
        const x3 = row.Polling_Interval_Coded;
        X.push(getDesignRow(x1, x2, x3));
        Y.push([row[responseKey]]);
    });
    
    const Xt = transpose(X);
    const XtX = multiply(Xt, X);
    const XtY = multiply(Xt, Y);
    
    const beta = solveLinearSystem(XtX, XtY);
    if (!beta) {
        console.error(`Failed to fit RSM for ${responseKey}. Matrix is singular.`);
        return Array(10).fill(0);
    }
    return beta.map(row => row[0]);
}

function predict(beta, x1, x2, x3) {
    const r = getDesignRow(x1, x2, x3);
    let pred = 0;
    for (let i = 0; i < 10; i++) {
        pred += beta[i] * r[i];
    }
    return pred;
}

// --- UI Updates & Calculations ---

function updateModels() {
    fittedModels.Switch_CPU_Pct = fitRSM(currentDataset, 'Switch_CPU_Pct');
    fittedModels.Telemetry_Accuracy_Pct = fitRSM(currentDataset, 'Telemetry_Accuracy_Pct');
    fittedModels.Induced_Latency_Ms = fitRSM(currentDataset, 'Induced_Latency_Ms');
}

function getCodedValue(val, factorName) {
    if (factorName === 'shaping_rate') {
        return (val - 55.0) / 45.0; // [10, 100] -> [-1, 1]
    } else if (factorName === 'burst_size') {
        return (val - 105.0) / 95.0; // [10, 200] -> [-1, 1]
    } else if (factorName === 'polling_int') {
        return (val - 5.5) / 4.5; // [1.0, 10.0] -> [-1, 1]
    }
    return 0;
}

function updatePredictions() {
    const rate = parseFloat(document.getElementById('input-shaping').value);
    const burst = parseFloat(document.getElementById('input-burst').value);
    const polling = parseFloat(document.getElementById('input-polling').value);
    
    // Update labels
    document.getElementById('val-shaping').innerText = `${rate} Mbps`;
    document.getElementById('val-burst').innerText = `${burst} KB`;
    document.getElementById('val-polling').innerText = `${polling} s`;
    
    // Convert to coded
    const x1 = getCodedValue(rate, 'shaping_rate');
    const x2 = getCodedValue(burst, 'burst_size');
    const x3 = getCodedValue(polling, 'polling_int');
    
    // Predict
    let cpu = predict(fittedModels.Switch_CPU_Pct, x1, x2, x3);
    let acc = predict(fittedModels.Telemetry_Accuracy_Pct, x1, x2, x3);
    let lat = predict(fittedModels.Induced_Latency_Ms, x1, x2, x3);
    
    // Clamp to realistic bounds
    cpu = Math.max(0.5, Math.min(100.0, cpu));
    acc = Math.max(0.0, Math.min(100.0, acc));
    lat = Math.max(0.1, lat);
    
    // Update numerical values in cards
    document.getElementById('resp-cpu-val').innerText = cpu.toFixed(1);
    document.getElementById('resp-acc-val').innerText = acc.toFixed(1);
    document.getElementById('resp-lat-val').innerText = lat.toFixed(1);
    
    // Update circular gauges
    // SVGs have circumference 2 * pi * r = 2 * 3.14159 * 28 = 175.9
    const cpuOffset = 175.9 - (cpu / 100) * 175.9;
    const accOffset = 175.9 - (acc / 100) * 175.9;
    
    document.getElementById('gauge-cpu-fill').setAttribute('stroke-dasharray', `${175.9 - cpuOffset}, 175.9`);
    document.getElementById('gauge-acc-fill').setAttribute('stroke-dasharray', `${175.9 - accOffset}, 175.9`);
    
    // Update Plotly 3D plot
    updatePlot3D(x3);
}

// --- Render Table ---

function renderTable() {
    const tbody = document.getElementById('bbd-table-body');
    tbody.innerHTML = '';
    
    currentDataset.forEach((row, idx) => {
        const tr = document.createElement('tr');
        tr.id = `bbd-row-${row.Run}`;
        
        // Highlight if center point
        const isCenter = row.Shaping_Rate_Coded === 0 && row.Burst_Size_Coded === 0 && row.Polling_Interval_Coded === 0;
        const badgeClass = isCenter ? 'badge center' : 'badge factorial';
        const badgeText = isCenter ? 'CENTER' : 'EDGE';
        
        tr.innerHTML = `
            <td>${row.Run}</td>
            <td><span class="${badgeClass}">${badgeText}</span></td>
            <td>${row.Shaping_Rate_Mbps}</td>
            <td>${row.Burst_Size_KB}</td>
            <td>${row.Polling_Interval_Sec.toFixed(1)}</td>
            <td>${row.Switch_CPU_Pct.toFixed(1)}%</td>
            <td>${row.Telemetry_Accuracy_Pct.toFixed(1)}%</td>
            <td>${row.Induced_Latency_Ms.toFixed(1)}</td>
        `;
        
        tr.addEventListener('click', () => {
            // Load this run configuration into the sliders
            document.getElementById('input-shaping').value = row.Shaping_Rate_Mbps;
            document.getElementById('input-burst').value = row.Burst_Size_KB;
            document.getElementById('input-polling').value = row.Polling_Interval_Sec;
            
            // Highlight row
            document.querySelectorAll('.bbd-table tr').forEach(r => r.classList.remove('selected'));
            tr.classList.add('selected');
            
            updatePredictions();
            addTerminalLine(`Loaded BBD Run ${row.Run} configuration into tactical simulator.`, 'system');
        });
        
        tbody.appendChild(tr);
    });
}

// --- Plotly 3D Surface Rendering ---

function updatePlot3D(currentX3) {
    const x3Val = currentX3; // Polling interval coded value
    
    // Generate a 20x20 grid for X1 (Shaping Rate) and X2 (Burst Size)
    const steps = 25;
    const x1Range = [];
    const x2Range = [];
    const zData = [];
    
    const beta = fittedModels[selectedResponse];
    
    // Map coded range [-1.2, 1.2] to actual physical values for labels
    for (let i = 0; i < steps; i++) {
        const coded = -1.2 + (2.4 * i) / (steps - 1);
        x1Range.push(55.0 + coded * 45.0); // Shaping rate
        x2Range.push(105.0 + coded * 95.0); // Burst size
    }
    
    for (let i = 0; i < steps; i++) {
        const row = [];
        const x2 = -1.2 + (2.4 * i) / (steps - 1);
        for (let j = 0; j < steps; j++) {
            const x1 = -1.2 + (2.4 * j) / (steps - 1);
            let val = predict(beta, x1, x2, x3Val);
            
            // Clamp predictions
            if (selectedResponse === 'Switch_CPU_Pct') val = Math.max(0, Math.min(100, val));
            if (selectedResponse === 'Telemetry_Accuracy_Pct') val = Math.max(0, Math.min(100, val));
            if (selectedResponse === 'Induced_Latency_Ms') val = Math.max(0.1, val);
            
            row.push(val);
        }
        zData.push(row);
    }
    
    let titleText = "Switch CPU Utilization (%)";
    let colorscale = 'Reds';
    if (selectedResponse === 'Telemetry_Accuracy_Pct') {
        titleText = "Telemetry Accuracy (%)";
        colorscale = 'YlGnBu';
    } else if (selectedResponse === 'Induced_Latency_Ms') {
        titleText = "Induced Latency (ms)";
        colorscale = 'Viridis';
    }
    
    const currentPollingSec = 5.5 + x3Val * 4.5;
    
    const data = [{
        z: zData,
        x: x1Range,
        y: x2Range,
        type: 'surface',
        colorscale: colorscale,
        colorbar: {
            title: { text: 'Value', font: { color: '#8a9098', size: 10 } },
            tickfont: { color: '#8a9098', size: 9 }
        }
    }];
    
    const layout = {
        title: {
            text: `RSM Response Surface: ${titleText}<br><sup>Fixed Polling Interval = ${currentPollingSec.toFixed(2)}s</sup>`,
            font: { color: '#ffffff', family: 'Outfit', size: 12 }
        },
        scene: {
            xaxis: { title: { text: 'Shaping (Mbps)', font: { color: '#8a9098', size: 10 } }, tickfont: { color: '#8a9098', size: 9 }, gridcolor: 'rgba(255,107,0,0.08)', backgroundcolor: 'rgba(0,0,0,0.2)' },
            yaxis: { title: { text: 'Burst Size (KB)', font: { color: '#8a9098', size: 10 } }, tickfont: { color: '#8a9098', size: 9 }, gridcolor: 'rgba(255,107,0,0.08)' },
            zaxis: { title: { text: 'Response', font: { color: '#8a9098', size: 10 } }, tickfont: { color: '#8a9098', size: 9 }, gridcolor: 'rgba(255,107,0,0.08)' }
        },
        margin: { l: 0, r: 0, b: 0, t: 50 },
        paper_bgcolor: 'transparent',
        plot_bgcolor: 'transparent'
    };
    
    const config = { responsive: true, displayModeBar: false };
    
    Plotly.react('plotly-chart', data, layout, config);
}

// --- Terminal Console Actions ---

const terminalLines = [];
function addTerminalLine(text, type = 'default') {
    const terminal = document.getElementById('terminal-body');
    const timestamp = new Date().toLocaleTimeString();
    
    let html = '';
    if (type === 'system') {
        html = `<div class="terminal-line"><span class="terminal-prompt">[${timestamp}] SYS>></span><span class="terminal-system">${text}</span></div>`;
    } else if (type === 'error') {
        html = `<div class="terminal-line"><span class="terminal-prompt">[${timestamp}] ERR>></span><span class="terminal-error">${text}</span></div>`;
    } else if (type === 'prompt') {
        html = `<div class="terminal-line"><span class="terminal-prompt">[${timestamp}] OVS#</span><span class="terminal-text">${text}</span></div>`;
    } else {
        html = `<div class="terminal-line"><span class="terminal-prompt">[${timestamp}]</span><span class="terminal-text">${text}</span></div>`;
    }
    
    terminal.innerHTML += html;
    terminal.scrollTop = terminal.scrollHeight;
}

function clearTerminal() {
    document.getElementById('terminal-body').innerHTML = '';
}

// --- Simulated Mininet Execution (BBD Run) ---

async function simulateMininetBBD() {
    const btn = document.getElementById('btn-run-simulation');
    btn.disabled = true;
    btn.innerText = "EMULATING...";
    
    clearTerminal();
    addTerminalLine("Initializing Box-Behnken Emulation Suite...", "system");
    await sleep(800);
    addTerminalLine("Target topology: 1 Switch (OVS), 2 Hosts, 1 Central Controller.", "default");
    await sleep(600);
    addTerminalLine("Testing 15 configurations based on Response Surface Design.", "default");
    await sleep(600);
    
    // Simulate each run
    for (let i = 0; i < currentDataset.length; i++) {
        const r = currentDataset[i];
        addTerminalLine(`RUN ${r.Run}/15: Shaping=${r.Shaping_Rate_Mbps}Mbps, Burst=${r.Burst_Size_KB}KB, Polling=${r.Polling_Interval_Sec.toFixed(1)}s`, 'prompt');
        await sleep(400);
        addTerminalLine(`  Configuring interface s1-eth2: tbf rate ${r.Shaping_Rate_Mbps}Mbit burst ${r.Burst_Size_KB}Kb latency 100ms`, 'default');
        await sleep(300);
        addTerminalLine(`  Generating background traffic: h1 iperf client -> h2 iperf server...`, 'default');
        await sleep(500);
        addTerminalLine(`  Measuring metrics (Switch CPU, Telemetry Accuracy, RTT)...`, 'default');
        await sleep(600);
        addTerminalLine(`  Results: CPU=${r.Switch_CPU_Pct.toFixed(1)}%, Accuracy=${r.Telemetry_Accuracy_Pct.toFixed(1)}%, Latency=${r.Induced_Latency_Ms.toFixed(1)}ms`, 'system');
        
        // Flash row in table
        const rowEl = document.getElementById(`bbd-row-${r.Run}`);
        if (rowEl) {
            rowEl.style.background = 'rgba(255, 107, 0, 0.3)';
            setTimeout(() => {
                rowEl.style.background = '';
            }, 500);
        }
    }
    
    addTerminalLine("Emulation complete. Exporting results to telemetry_results.csv.", "system");
    btn.disabled = false;
    btn.innerText = "RUN EMULATION";
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// --- CSV Exporter & Importer ---

function exportCSV() {
    let csvContent = "data:text/csv;charset=utf-8,";
    // Headers
    csvContent += "Run,Shaping_Rate_Coded,Burst_Size_Coded,Polling_Interval_Coded,Shaping_Rate_Mbps,Burst_Size_KB,Polling_Interval_Sec,Switch_CPU_Pct,Telemetry_Accuracy_Pct,Induced_Latency_Ms\r\n";
    
    currentDataset.forEach(row => {
        const line = [
            row.Run,
            row.Shaping_Rate_Coded,
            row.Burst_Size_Coded,
            row.Polling_Interval_Coded,
            row.Shaping_Rate_Mbps,
            row.Burst_Size_KB,
            row.Polling_Interval_Sec,
            row.Switch_CPU_Pct,
            row.Telemetry_Accuracy_Pct,
            row.Induced_Latency_Ms
        ].join(",");
        csvContent += line + "\r\n";
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "telemetry_results.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    addTerminalLine("Exported telemetry_results.csv to system.", "system");
}

function handleCSVFile(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        const text = e.target.result;
        parseAndLoadCSV(text);
    };
    reader.readAsText(file);
}

function parseAndLoadCSV(text) {
    try {
        const lines = text.trim().split('\n');
        if (lines.length < 2) throw new Error("File is empty or missing data rows.");
        
        // Parse headers
        const headers = lines[0].split(',').map(h => h.trim());
        const tempDataset = [];
        
        for (let i = 1; i < lines.length; i++) {
            const cols = lines[i].split(',').map(c => parseFloat(c.trim()));
            if (cols.length < headers.length) continue;
            
            const row = {};
            headers.forEach((h, idx) => {
                row[h] = cols[idx];
            });
            
            // Validate required columns
            if (isNaN(row.Run) || isNaN(row.Switch_CPU_Pct) || isNaN(row.Telemetry_Accuracy_Pct) || isNaN(row.Induced_Latency_Ms)) {
                throw new Error(`Invalid numeric data on line ${i + 1}`);
            }
            
            tempDataset.push(row);
        }
        
        if (tempDataset.length !== 15) {
            addTerminalLine(`Warning: Uploaded dataset has ${tempDataset.length} rows. Box-Behnken Design expects exactly 15 runs. Fitting might be unstable.`, 'error');
        }
        
        currentDataset = tempDataset;
        updateModels();
        renderTable();
        updatePredictions();
        
        addTerminalLine(`Successfully imported ${tempDataset.length} runs from CSV. Response surface models re-fitted.`, 'system');
    } catch (err) {
        addTerminalLine(`Failed to parse CSV: ${err.message}`, 'error');
    }
}

// --- Event Listeners & Initialization ---

document.addEventListener('DOMContentLoaded', () => {
    // 1. Fit models and render default UI
    updateModels();
    renderTable();
    
    // Select first row of table by default
    const firstRow = document.getElementById('bbd-row-1');
    if (firstRow) firstRow.classList.add('selected');
    
    // 2. Add event listeners to sliders
    const sliders = ['input-shaping', 'input-burst', 'input-polling'];
    sliders.forEach(id => {
        document.getElementById(id).addEventListener('input', updatePredictions);
    });
    
    // Initialize predictions and plot
    updatePredictions();
    
    // 3. Response selection buttons
    const responseRadios = document.getElementsByName('response-selector');
    responseRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            selectedResponse = e.target.value;
            const rate = parseFloat(document.getElementById('input-shaping').value);
            const x3 = getCodedValue(parseFloat(document.getElementById('input-polling').value), 'polling_int');
            updatePlot3D(x3);
            addTerminalLine(`Plotly visualizer switched to response: ${selectedResponse}`, 'system');
        });
    });
    
    // 4. Action buttons
    document.getElementById('btn-run-simulation').addEventListener('click', simulateMininetBBD);
    document.getElementById('btn-export-csv').addEventListener('click', exportCSV);
    
    // 5. Drag and Drop file uploader
    const dropzone = document.getElementById('file-upload-zone');
    const fileInput = document.getElementById('csv-file-input');
    
    dropzone.addEventListener('click', () => fileInput.click());
    
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleCSVFile(e.target.files[0]);
        }
    });
    
    dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.style.borderColor = 'var(--accent-orange)';
        dropzone.style.background = 'rgba(255, 107, 0, 0.08)';
    });
    
    dropzone.addEventListener('dragleave', () => {
        dropzone.style.borderColor = 'var(--border-color)';
        dropzone.style.background = 'rgba(255, 107, 0, 0.01)';
    });
    
    dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.style.borderColor = 'var(--border-color)';
        dropzone.style.background = 'rgba(255, 107, 0, 0.01)';
        
        if (e.dataTransfer.files.length > 0) {
            handleCSVFile(e.dataTransfer.files[0]);
        }
    });
    
    // 6. Initial terminal lines
    addTerminalLine("END PREDICTOR v1.0.4 Online.", "system");
    addTerminalLine("Connecting to OVS core controller... Done.", "system");
    addTerminalLine("Ready for traffic shaping optimization.", "default");
});
