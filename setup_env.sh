#!/bin/bash
# setup_env.sh - Environment setup script for Mininet Telemetry Emulation
# This script must be run with sudo privileges on a Debian/Ubuntu-based Linux system.

set -e

echo "=================================================================="
echo " Starting Environment Setup for Mininet Telemetry Emulation"
echo "=================================================================="

# 1. Update package list
echo "[1/4] Updating package lists..."
sudo apt-get update -y

# 2. Install Mininet, Open vSwitch, iperf, and Python3
echo "[2/4] Installing Mininet, Open vSwitch, iperf, and system tools..."
sudo apt-get install -y mininet openvswitch-switch iperf iputils-ping python3 python3-pip

# 3. Enable and start Open vSwitch service
echo "[3/4] Starting Open vSwitch service..."
sudo systemctl enable openvswitch-switch
sudo systemctl start openvswitch-switch

# 4. Install Python dependencies
# Note: We install these system-wide or via apt to ensure they are accessible
# within the Mininet Python execution context (which runs as root).
echo "[4/4] Installing Python libraries (pandas, psutil)..."
sudo apt-get install -y python3-pandas python3-psutil python3-numpy || {
    echo "Apt installation of Python libraries failed. Trying pip with --break-system-packages..."
    sudo pip3 install pandas psutil numpy --break-system-packages
}

echo "=================================================================="
echo " Setup Completed Successfully!"
echo " You can now run the emulation using:"
echo "   sudo python3 telemetry_sim.py"
echo "=================================================================="
