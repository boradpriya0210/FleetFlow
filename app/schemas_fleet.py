from typing import Optional
from datetime import datetime
from app.models import VehicleStatus, VehicleType, DriverStatus
from app.schemas import FleetFlowBaseModel

# ----------------- VEHICLE SCHEMAS -----------------
class VehicleBase(FleetFlowBaseModel):
    plate_number: str
    model: str
    type: VehicleType = VehicleType.TRUCK
    capacity: float
    current_odometer: float = 0.0
    status: VehicleStatus = VehicleStatus.AVAILABLE

class VehicleCreate(VehicleBase):
    pass

class VehicleUpdate(FleetFlowBaseModel):
    plate_number: Optional[str] = None
    model: Optional[str] = None
    type: Optional[VehicleType] = None
    capacity: Optional[float] = None
    status: Optional[VehicleStatus] = None
    current_odometer: Optional[float] = None

class VehicleInDBBase(VehicleBase):
    id: int

class Vehicle(VehicleInDBBase):
    pass

# ----------------- DRIVER SCHEMAS -----------------
class DriverBase(FleetFlowBaseModel):
    name: str
    status: DriverStatus = DriverStatus.OFF_DUTY
    license_number: str
    safety_score: float = 100.0

class DriverCreate(DriverBase):
    pass

class DriverUpdate(FleetFlowBaseModel):
    name: Optional[str] = None
    status: Optional[DriverStatus] = None
    license_number: Optional[str] = None
    safety_score: Optional[float] = None

class DriverInDBBase(DriverBase):
    id: int

class Driver(DriverInDBBase):
    pass
