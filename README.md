# PulseClick — Free Auto Clicker for Windows 11 & Windows 10

**PulseClick** is a fast, lightweight **auto clicker for Windows** combining a high-precision **automatic mouse clicker** and an **auto key presser for PC** in a single native desktop utility. Designed for Windows 11 and Windows 10 desktops and laptops, PulseClick delivers configurable millisecond click intervals, global hotkeys, and zero background bloat.

**Official Website & Interactive CPS Tester:** https://dewcerulean3203.github.io/pulseclick/

---

## Key Features

- **High-Precision Click Engine (Down to 1 ms)** — Configure exact click delays in hours, minutes, seconds, or milliseconds for a reliable, fast auto clicker on Windows 11 and Windows 10.
- **Mouse Clicker & Keyboard Auto Presser** — Automate Left, Right, or Middle mouse buttons, or switch to the built-in **auto key presser for PC** to repeat selected keyboard keys automatically.
- **Flexible Click Modes** — Supports Single click, Double click, and Hold-click behavior with either a fixed repeat count or continuous clicking until manually stopped.
- **Dynamic Cursor or Fixed Coordinates** — Click wherever your mouse pointer currently sits, or lock clicks to exact `X / Y` screen coordinates on multi-monitor setups.
- **Custom Global Hotkeys** — Start and stop clicking instantly from any full-screen app or game window using customizable hotkeys (`F6` default, configurable to `F6`–`F9` or custom keys).
- **Portable `.exe` & Lightweight Native Footprint** — Available both as a standard Windows installer (`.exe`) and a standalone portable `.zip` archive. Runs cleanly on laptops and desktop PCs with minimal CPU and RAM usage.

---

## System Requirements

| Requirement | Specification |
|---|---|
| **Operating System** | Windows 11 (64-bit) or Windows 10 (64-bit) |
| **Hardware** | Desktop PC or Windows Laptop (x64) |
| **Distribution** | Windows Setup Installer (`.exe`) & Portable Archive (`.zip`) |
| **Dependencies** | None — self-contained native Windows binary |
| **Permissions** | Standard user account (optional Administrator mode for elevated windows) |

---

## Quick Start

1. **Download PulseClick** from the [Releases](https://github.com/dewcerulean3203/pulseclick/releases) page or the [official website](https://dewcerulean3203.github.io/pulseclick/).
2. **Choose your mode:**
   - **Mouse Clicker** — pick Left, Right, or Middle button, click type (Single / Double), and interval in milliseconds.
   - **Key Presser** — select the target keyboard key and repeat delay.
3. **Set cursor behavior & repeat limit** — keep Dynamic Cursor or pick fixed `X / Y` coordinates, then choose *Repeat until stopped* or a specific click count.
4. **Toggle with your hotkey** — press `F6` (or your custom hotkey) to start and stop automated clicking at any time.

---

## Verify Your Download (SHA-256)

Before running any downloaded executable on Windows, you can verify its integrity using PowerShell:

```powershell
Get-FileHash .\PulseClick-Setup-x64.exe -Algorithm SHA256
```

Compare the output hash with the checksum published in the corresponding GitHub Release notes.

---

## Frequently Asked Questions

### Does PulseClick work on both Windows 11 and Windows 10?
Yes. PulseClick is built natively for 64-bit Windows 11 and Windows 10 on both desktop PCs and laptops.

### Can it press keyboard keys as well as mouse buttons?
Yes. Alongside automatic mouse clicking (Left, Right, and Middle buttons), PulseClick includes a keyboard auto presser mode for repeating specific keys at a custom interval.

### What is the difference between the Installer (`.exe`) and Portable (`.zip`) versions?
The Installer adds Start Menu shortcuts and standard Windows uninstallation support. The Portable `.zip` runs directly from any folder or USB drive without modifying the Windows Registry.

### Does it work with a laptop touchpad?
Yes. Automated clicks are dispatched through standard Windows input APIs, so you do not need an external USB mouse attached to use the auto clicker on a Windows laptop.

---

## Links

- **Website:** https://dewcerulean3203.github.io/pulseclick/
- **Downloads & Releases:** https://github.com/dewcerulean3203/pulseclick/releases

