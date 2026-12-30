# SafeWare 🏠

> **Research prototype — not production ready.** Simulated security devices, random anomaly alerts and mock control. No actual connected equipment or verified protection. Demonstration only; not a production service. Original feature descriptions below are aspirations rather than verified capabilities. See [audit notes](docs/AUDIT-2026-12-30.md).


![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=flat-square&logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-009688?style=flat-square&logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=flat-square&logo=python)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

> Smart Home Security Dashboard with AI Anomaly Detection

SafeWare integrates IoT devices with AI-powered anomaly detection for comprehensive home security.

## ✨ Features

- 🏠 **Unified Device Management** - Control all security devices from one dashboard
- 🤖 **AI Anomaly Detection** - Machine learning reduces false alarms
- 📊 **Real-time Monitoring** - Live status updates for all devices
- 🚨 **Smart Alerts** - Context-aware notifications with severity levels
- ⚡ **Automated Responses** - Configurable actions based on threat level
- 🔋 **Battery Health Tracking** - Monitor device power levels remotely
- 🌐 **Network Status** - Verify connectivity and signal strength
- 🎮 **Remote Control** - Lock/unlock, arm/disarm from anywhere
- 🎨 **Glassmorphism UI** - Modern intuitive security dashboard

## 🚀 Tech Stack

### Frontend
- **React 18.2.0** - UI Framework
- **Vite 5.0.8** - Build tool
- **Framer Motion 10.16.4** - Animation library
- **Lucide React** - Icon library

### Backend
- **FastAPI 0.104.1** - Python web framework
- **Uvicorn 0.24.0** - ASGI server
- **Pydantic 2.5.0** - Data validation

## 📦 Installation

### Frontend
```bash
cd code/frontend
npm install
npm run dev
```

### Backend
```bash
cd code/backend
pip install -r requirements.txt
python main.py
```

## 🎯 Usage

1. Connect your IoT security devices
2. Monitor real-time status and alerts
3. Configure automated responses
4. Control devices remotely

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ by Vitarn-HQ
