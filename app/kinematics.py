import math
from typing import List, Dict, Tuple, Optional
from app.schemas import KinematicsResponse

def solve_3link_ik(
    target_x: float,
    target_y: float,
    target_angle_deg: float = 0.0,
    link_lengths: Optional[List[float]] = None
) -> KinematicsResponse:
    """
    Computes inverse kinematics for a 3-DOF planar robotic manipulator.
    L1, L2: main arm links
    L3: wrist/end-effector link oriented at target_angle_deg
    """
    if link_lengths is None or len(link_lengths) < 3:
        l1, l2, l3 = 250.0, 200.0, 100.0
    else:
        l1, l2, l3 = link_lengths[0], link_lengths[1], link_lengths[2]

    total_reach = l1 + l2 + l3
    phi_rad = math.radians(target_angle_deg)

    # Wrist center position (wx, wy)
    wx = target_x - l3 * math.cos(phi_rad)
    wy = target_y - l3 * math.sin(phi_rad)

    dist_to_wrist_sq = wx**2 + wy**2
    dist_to_wrist = math.sqrt(dist_to_wrist_sq)

    # Check reachability of wrist
    min_reach = abs(l1 - l2)
    max_reach = l1 + l2

    if dist_to_wrist > max_reach:
        # Scale to max boundary
        scale = max_reach / (dist_to_wrist + 1e-6)
        wx_clamped = wx * scale
        wy_clamped = wy * scale
        dist_to_wrist = max_reach - 0.001
        dist_to_wrist_sq = dist_to_wrist**2
        reachable = False
        message = "Target outside arm workspace envelope. Clamped to nearest boundary."
    elif dist_to_wrist < min_reach:
        dist_to_wrist = min_reach + 0.001
        dist_to_wrist_sq = dist_to_wrist**2
        wx_clamped = wx
        wy_clamped = wy
        reachable = False
        message = "Target within inner arm deadzone. Posture adjusted."
    else:
        wx_clamped = wx
        wy_clamped = wy
        reachable = True
        message = "Optimal inverse kinematics solution calculated."

    # Cosine law for theta2 (elbow angle)
    cos_theta2 = (dist_to_wrist_sq - l1**2 - l2**2) / (2.0 * l1 * l2)
    cos_theta2 = max(-1.0, min(1.0, cos_theta2))

    # Elbow-up solution
    theta2 = -math.acos(cos_theta2)

    # Base angle theta1
    alpha = math.atan2(wy_clamped, wx_clamped)
    beta = math.atan2(l2 * math.sin(theta2), l1 + l2 * math.cos(theta2))
    theta1 = alpha - beta

    # Wrist angle theta3
    theta3 = phi_rad - (theta1 + theta2)

    # Compute actual forward kinematics joint positions
    j0 = {"x": 0.0, "y": 0.0}
    j1 = {
        "x": round(l1 * math.cos(theta1), 2),
        "y": round(l1 * math.sin(theta1), 2)
    }
    j2 = {
        "x": round(j1["x"] + l2 * math.cos(theta1 + theta2), 2),
        "y": round(j1["y"] + l2 * math.sin(theta1 + theta2), 2)
    }
    ee = {
        "x": round(j2["x"] + l3 * math.cos(theta1 + theta2 + theta3), 2),
        "y": round(j2["y"] + l3 * math.sin(theta1 + theta2 + theta3), 2)
    }

    t1_deg = round(math.degrees(theta1), 2)
    t2_deg = round(math.degrees(theta2), 2)
    t3_deg = round(math.degrees(theta3), 2)

    return KinematicsResponse(
        success=True,
        reachable=reachable,
        joint_angles_deg=[t1_deg, t2_deg, t3_deg],
        joint_angles_rad=[round(theta1, 4), round(theta2, 4), round(theta3, 4)],
        elbow_posture="ELBOW_UP",
        target={"x": round(target_x, 2), "y": round(target_y, 2), "angle_deg": target_angle_deg},
        joint_positions=[j0, j1, j2],
        end_effector_pos=ee,
        workspace_radius_mm=round(total_reach, 2),
        message=message
    )
