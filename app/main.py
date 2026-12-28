import time
import math
import random
import uuid
from datetime import datetime
from typing import Optional, List

from fastapi import FastAPI, Request, HTTPException
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi.middleware.cors import CORSMiddleware

from app.data import BIO_DATA, PROJECTS_DATA, OPERATING_PRINCIPLE, FOOTER_DATA
from app.schemas import KinematicsRequest, KinematicsResponse, ContactSubmission, ContactResponse, TelemetryStatus
from app.kinematics import solve_3link_ik

app = FastAPI(
    title="Animated Robotics Portfolio API",
    description="High-performance backend for the Cybernetic Robotics Engineering Portfolio",
    version="2.4.0"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Static files and templates
app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")

SERVER_START_TIME = time.time()

@app.get("/", response_class=HTMLResponse)
async def index(request: Request):
    """
    Renders the full animated robotics portfolio interface.
    Supports preview route /#about as specified in the Figma project design.
    """
    return templates.TemplateResponse(request, "index.html", {
        "bio": BIO_DATA,
        "projects": PROJECTS_DATA,
        "principle": OPERATING_PRINCIPLE,
        "footer": FOOTER_DATA,
        "current_year": datetime.now().year,
        "server_uptime": round(time.time() - SERVER_START_TIME, 1)
    })

@app.get("/api/status", response_model=TelemetryStatus)
async def get_system_status():
    """
    Returns real-time simulated telemetry for the robotics stack.
    """
    uptime = time.time() - SERVER_START_TIME
    # Realistic slight telemetry variation
    t = time.time()
    cpu_load = round(18.5 + 4.2 * math.sin(t * 0.5) + random.uniform(-1.0, 1.0), 1)
    bus_v = round(48.2 + 0.3 * math.sin(t * 0.2), 2)
    bus_a = round(3.8 + 1.2 * math.sin(t * 0.8), 2)
    
    # 7-axis joint temperatures
    temps = [round(28.0 + i * 1.5 + 0.8 * math.sin(t * 0.1 * (i + 1)), 1) for i in range(7)]

    # Dynamic IMU orientation quaternion
    roll = 0.02 * math.sin(t * 0.5)
    pitch = 0.015 * math.cos(t * 0.4)
    yaw = 0.05 * math.sin(t * 0.1)

    cy = math.cos(yaw * 0.5)
    sy = math.sin(yaw * 0.5)
    cp = math.cos(pitch * 0.5)
    sp = math.sin(pitch * 0.5)
    cr = math.cos(roll * 0.5)
    sr = math.sin(roll * 0.5)

    qw = round(cr * cp * cy + sr * sp * sy, 4)
    qx = round(sr * cp * cy - cr * sp * sy, 4)
    qy = round(cr * sp * cy + sr * cp * sy, 4)
    qz = round(cr * cp * sy - sr * sp * cy, 4)

    return TelemetryStatus(
        system_status="SYS_NOMINAL // ROS 2 IRON",
        ros2_domain_id=42,
        active_nodes=18,
        cpu_load_pct=cpu_load,
        bus_voltage_v=bus_v,
        bus_current_a=bus_a,
        joint_temperatures_c=temps,
        imu_quaternion={"w": qw, "x": qx, "y": qy, "z": qz},
        uptime_seconds=round(uptime, 1)
    )

@app.get("/api/projects")
async def get_projects(category: Optional[str] = None):
    """
    Returns list of robotics projects, with optional category filtering.
    """
    if category:
        cat_lower = category.lower()
        filtered = [p for p in PROJECTS_DATA if cat_lower in p["category_label"].lower()]
        return {"total": len(filtered), "projects": filtered}
    return {"total": len(PROJECTS_DATA), "projects": PROJECTS_DATA}

@app.get("/api/projects/{slug}")
async def get_project_by_slug(slug: str):
    """
    Returns deep specifications and telemetry for a specific robotics project.
    """
    for project in PROJECTS_DATA:
        if project["id"] == slug or project["sys_id"].lower() == slug.lower():
            return project
    raise HTTPException(status_code=404, detail=f"Robotics project '{slug}' not found in registry.")

@app.post("/api/kinematics/solve", response_model=KinematicsResponse)
async def solve_kinematics(req: KinematicsRequest):
    """
    Real-time Inverse Kinematics analytical solver endpoint.
    Computes joint angles [theta1, theta2, theta3] for a 3-DOF planar robot arm.
    """
    result = solve_3link_ik(
        target_x=req.target_x,
        target_y=req.target_y,
        target_angle_deg=req.target_angle_deg or 0.0,
        link_lengths=req.link_lengths
    )
    return result

@app.post("/api/contact", response_model=ContactResponse)
async def submit_contact(submission: ContactSubmission):
    """
    Receives mission briefing / contact form submissions.
    Generates a simulated military-grade telemetry dispatch hash and acknowledgment.
    """
    tx_id = f"TX-{uuid.uuid4().hex[:8].upper()}"
    ts = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%SZ")

    return ContactResponse(
        status="TRANSMISSION_ACKNOWLEDGED",
        transmission_id=tx_id,
        timestamp=ts,
        message=f"Transmission received from {submission.name}. Encrypted channel established.",
        dispatch_ack={
            "mission_type": submission.mission_type,
            "sender": submission.email,
            "subject": submission.subject,
            "packet_integrity": "100% OK",
            "dispatch_queue": "PRIORITY_1_HIGH"
        }
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)
