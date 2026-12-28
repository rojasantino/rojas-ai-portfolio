from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional, Dict, Any

class KinematicsRequest(BaseModel):
    target_x: float = Field(..., description="Target X coordinate in mm", example=350.0)
    target_y: float = Field(..., description="Target Y coordinate in mm", example=250.0)
    target_angle_deg: Optional[float] = Field(0.0, description="End-effector target orientation in degrees")
    link_lengths: Optional[List[float]] = Field([250.0, 200.0, 100.0], description="Lengths of links [L1, L2, L3] in mm")

class KinematicsResponse(BaseModel):
    success: bool
    reachable: bool
    joint_angles_deg: List[float]
    joint_angles_rad: List[float]
    elbow_posture: str
    target: Dict[str, float]
    joint_positions: List[Dict[str, float]]
    end_effector_pos: Dict[str, float]
    workspace_radius_mm: float
    message: str

class ContactSubmission(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: str = Field(..., min_length=5, max_length=150)
    subject: str = Field(..., min_length=3, max_length=150)
    mission_type: str = Field("Contract R&D", max_length=100)
    message: str = Field(..., min_length=10, max_length=3000)

class ContactResponse(BaseModel):
    status: str
    transmission_id: str
    timestamp: str
    message: str
    dispatch_ack: Dict[str, Any]

class TelemetryStatus(BaseModel):
    system_status: str
    ros2_domain_id: int
    active_nodes: int
    cpu_load_pct: float
    bus_voltage_v: float
    bus_current_a: float
    joint_temperatures_c: List[float]
    imu_quaternion: Dict[str, float]
    uptime_seconds: float
