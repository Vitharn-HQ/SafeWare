from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI(title="SafeWare API", version="1.0.0")

from fastapi.responses import JSONResponse
@app.middleware("http")
async def review_only_guard(request, call_next):
    if request.method not in {"GET", "HEAD", "OPTIONS"}:
        return JSONResponse({"detail": "Research prototype: interactive actions are disabled; no real-world processing."}, status_code=503)
    return await call_next(request)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[f"http://{host}:{port}" for host in ("localhost", "127.0.0.1") for port in range(3000, 3020)],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Device(BaseModel):
    id: int
    name: str
    type: str
    status: str
    battery: int
    last_active: str

class Alert(BaseModel):
    id: int
    type: str
    device: str
    severity: str
    timestamp: str
    resolved: bool = False

class SecurityStatus(BaseModel):
    overall_status: str
    monitoring_active: bool
    devices_online: int
    total_devices: int
    threat_level: str

@app.get("/")
async def root():
    return {"message": "SafeWare API - Smart Home Security", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/api/devices", response_model=List[Device])
async def get_devices():
    devices = [
        {"id": 1, "name": "Front Door", "type": "lock", "status": "locked", "battery": 85, "last_active": datetime.now().isoformat()},
        {"id": 2, "name": "Back Door", "type": "lock", "status": "locked", "battery": 72, "last_active": datetime.now().isoformat()},
        {"id": 3, "name": "Living Room", "type": "camera", "status": "active", "battery": 90, "last_active": datetime.now().isoformat()},
        {"id": 4, "name": "Kitchen", "type": "camera", "status": "active", "battery": 68, "last_active": datetime.now().isoformat()},
        {"id": 5, "name": "Motion Sensor", "type": "sensor", "status": "armed", "battery": 95, "last_active": datetime.now().isoformat()},
        {"id": 6, "name": "Thermostat", "type": "thermostat", "status": "normal", "battery": 80, "last_active": datetime.now().isoformat()},
    ]
    return devices

@app.get("/api/devices/{device_id}", response_model=Device)
async def get_device(device_id: int):
    devices = await get_devices()
    for device in devices:
        if device["id"] == device_id:
            return device
    raise HTTPException(status_code=404, detail="Device not found")

@app.post("/api/devices/{device_id}/control")
async def control_device(device_id: int, action: str):
    return {
        "device_id": device_id,
        "action": action,
        "status": "success",
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/alerts", response_model=List[Alert])
async def get_alerts():
    alerts = []
    alert_types = ["Motion Detected", "Door Opened", "Unknown Device", "Battery Low"]
    
    for i in range(random.randint(0, 5)):
        alerts.append(Alert(
            id=i,
            type=random.choice(alert_types),
            device=f"Device {i+1}",
            severity=random.choice(["high", "medium", "low"]),
            timestamp=datetime.now().isoformat(),
            resolved=random.choice([True, False])
        ))
    
    return alerts

@app.post("/api/alerts/{alert_id}/resolve")
async def resolve_alert(alert_id: int):
    return {"message": "Alert resolved", "alert_id": alert_id, "resolved": True}

@app.get("/api/security-status", response_model=SecurityStatus)
async def get_security_status():
    return SecurityStatus(
        overall_status="secure",
        monitoring_active=True,
        devices_online=6,
        total_devices=6,
        threat_level="low"
    )

@app.post("/api/analyze-anomaly")
async def analyze_anomaly(device_id: int, sensor_data: dict):
    is_anomaly = random.random() > 0.8
    
    return {
        "is_anomaly": is_anomaly,
        "confidence": round(random.uniform(0.85, 0.98), 2),
        "anomaly_type": random.choice(["unusual pattern", "deviation from baseline", "suspicious activity"]) if is_anomaly else None,
        "recommended_action": "investigate" if is_anomaly else "monitor"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
