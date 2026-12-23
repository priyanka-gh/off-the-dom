#!/bin/sh
# Waits until the emulator has booted and can reach this machine (Expo Go
# loads the bundle over the network, which can come up late after a cold boot).
A="$HOME/Library/Android/sdk/platform-tools/adb"
for i in $(seq 1 60); do [ "$($A shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = "1" ] && break; sleep 5; done
for i in $(seq 1 60); do $A shell service check activity 2>/dev/null | grep -q found && break; sleep 5; done
IP=$(ipconfig getifaddr en0)
for i in $(seq 1 40); do $A shell ping -c1 -W1 "$IP" >/dev/null 2>&1 && break; sleep 3; done
sleep 5
echo "emulator ready"
