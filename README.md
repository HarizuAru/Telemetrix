# Mininet Traffic Measurement & Shaping Emulation (Endfield Telemetry Dashboard)

An advanced network emulation prototype using the Mininet API, integrated with a tactical, high-fidelity web dashboard styled with the **Arknights: Endfield** industrial sci-fi aesthetic. 

This project allows network engineers to investigate, optimize, and model the impact of traffic shaping and telemetry polling on system performance using **Box-Behnken Experimental Design (BBD)** and **Response Surface Methodology (RSM)**.

---

## System Overview & Logic

When deploying network traffic measurement and shaping in Software-Defined Networks (SDN), three key factors interact:
1. **Shaping Rate ($X_1$)**: The bandwidth limit configured on the interfaces using Token Bucket Filter (TBF).
2. **Burst Size ($X_2$)**: The maximum size of the token bucket (Bc) which dictates how much traffic can pass at line rate before shaping kicks in.
3. **Telemetry Polling Interval ($X_3$)**: How often the controller queries the switch for flow statistics via OpenFlow.

These three factors impact three key performance responses:
1. **Switch CPU Utilization ($Y_1$)**: More frequent polling and higher packet throughput increase CPU load on the Open vSwitch (`ovs-vswitchd`) daemon.
2. **Telemetry Measurement Accuracy ($Y_2$)**: The accuracy of flow rate estimation compared to the actual traffic rate. Longer polling intervals miss traffic bursts and lead to lower accuracy.
3. **Induced Latency ($Y_3$)**: Traffic shaping forces packets to queue when they exceed the rate, inducing RTT latency (bufferbloat).

### Experimental Design (Box-Behnken)
Instead of a full factorial design (which would require $3^3 = 27$ runs), this prototype implements a **Box-Behnken Design (BBD)** requiring only **15 runs** (12 edge points and 3 center points). This efficiently fits a second-order polynomial response surface:

$$Y = \beta_0 + \sum \beta_i X_i + \sum \beta_{ii} X_i^2 + \sum \beta_{ij} X_i X_j$$

---

## File Structure

- [telemetry_sim.py](file:///f:/FYP%20Projects/Telemetrix/telemetry_sim.py): Mininet Python emulation script.
- [setup_env.sh](file:///f:/FYP%20Projects/Telemetrix/setup_env.sh): Bash environment setup script for Ubuntu/Debian.
- [index.html](file:///f:/FYP%20Projects/Telemetrix/index.html): The main web dashboard.
- [style.css](file:///f:/FYP%20Projects/Telemetrix/style.css): Custom CSS styling implementing the Arknights: Endfield motif.
- [app.js](file:///f:/FYP%20Projects/Telemetrix/app.js): Client-side mathematical RSM regression solver, Plotly 3D visualizer, and real-time simulator.

---

## Quick Start Guide

### Step 1: Set Up the Mininet Environment (Linux)
Transfer the files to a Debian/Ubuntu-based machine (or VM) and run the setup script to install Mininet, Open vSwitch, and Python libraries:

```bash
chmod +x setup_env.sh
sudo ./setup_env.sh
```

### Step 2: Run the Emulation
Execute the emulation script with root privileges. It will automatically run the 15-run BBD matrix, measure CPU, accuracy, and latency, and export the data:

```bash
sudo python3 telemetry_sim.py
```

This generates [telemetry_results.csv](file:///f:/FYP%20Projects/Telemetrix/telemetry_results.csv) in the same directory.

### Step 3: Launch the Endfield Dashboard
Double-click [index.html](file:///f:/FYP%20Projects/Telemetrix/index.html) (or serve it locally) on any operating system (including Windows). 
- **Offline Simulator**: The dashboard comes pre-loaded with a high-fidelity mathematical model representing typical network behavior. Move the sliders to predict performance in real-time.
- **Visualizer**: Select different response variables (CPU, Accuracy, Latency) to see the interactive 3D Response Surface warp in real-time.
- **Import Real Data**: Drag-and-drop your generated `telemetry_results.csv` directly into the upload zone. The dashboard will instantly re-fit the quadratic RSM models using a built-in matrix solver and update all visualizations to match your real-world experiment!

---

## Interpreting the CSV Output

The exported `telemetry_results.csv` contains the following headers:

| Header | Description | Type |
|---|---|---|
| `Run` | The experimental run order (1 to 15) | Identifier |
| `Shaping_Rate_Coded` | Coded value for Shaping Rate ($-1$, $0$, $+1$) | Factor |
| `Burst_Size_Coded` | Coded value for Burst Size ($-1$, $0$, $+1$) | Factor |
| `Polling_Interval_Coded` | Coded value for Polling Interval ($-1$, $0$, $+1$) | Factor |
| `Shaping_Rate_Mbps` | Physical Shaping Rate ($10$, $55$, $100$ Mbps) | Factor |
| `Burst_Size_KB` | Physical Burst Size ($10$, $105$, $200$ KB) | Factor |
| `Polling_Interval_Sec` | Physical Polling Interval ($1.0$, $5.5$, $10.0$ seconds) | Factor |
| `Switch_CPU_Pct` | Measured average CPU usage of `ovs-vswitchd` | Response |
| `Telemetry_Accuracy_Pct` | Measured telemetry accuracy against `iperf` throughput | Response |
| `Induced_Latency_Ms` | Measured average round-trip time (RTT) during traffic | Response |

### Importing to Minitab or SPSS for RSM Analysis
This CSV is formatted for direct import into statistical packages:
1. **Minitab**: Go to `File > Open Worksheet`, select `telemetry_results.csv`. Then use `Stat > DOE > Response Surface > Analyze Response Surface Design` to fit models, find optimal configurations, and plot contour/surface plots.
2. **SPSS**: Go to `File > Open > Data`, select the CSV. Run `Analyze > Regression > Linear` or `Analyze > General Linear Model > Multivariate` to perform the quadratic regression.
