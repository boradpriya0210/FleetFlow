from typing import Optional
from datetime import datetime
from app.models import TripStatus
from app.schemas import FleetFlowBaseModel

# ----------------- TRIP SCHEMAS -----------------
class TripBase(FleetFlowBaseModel):
    vehicle_id: int
    driver_id: int
    customer_id: int
    status: TripStatus = TripStatus.DRAFT
    cargo_weight: float
    origin: str
    destination: str
    start_time: Optional[datetime] = None
    end_time: Optional[datetime] = None
    start_odometer: Optional[float] = None
    end_odometer: Optional[float] = None

class TripCreate(TripBase):
    pass

class TripUpdate(FleetFlowBaseModel):
    status: Optional[TripStatus] = None
    end_odometer: Optional[float] = None
    start_time: Optional[datetime] = None
    end_time: Optional[datetime] = None

class TripInDBBase(TripBase):
    id: int
    created_at: datetime

class Trip(TripInDBBase):
    pass

# ----------------- MAINTENANCE LOG SCHEMAS -----------------
class MaintenanceRecordBase(FleetFlowBaseModel):
    vehicle_id: int
    date: datetime
    type: str
    cost: float
    description: str

class MaintenanceRecordCreate(MaintenanceRecordBase):
    pass

class MaintenanceRecordInDBBase(MaintenanceRecordBase):
    id: int

class MaintenanceRecord(MaintenanceRecordInDBBase):
    pass
