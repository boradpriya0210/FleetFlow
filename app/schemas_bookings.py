from typing import Optional
from datetime import datetime
from app.models import BookingStatus
from app.schemas import FleetFlowBaseModel

class BookingBase(FleetFlowBaseModel):
    vehicle_type: str
    weight: float
    origin: str
    destination: str

class BookingCreate(BookingBase):
    pass

class BookingUpdate(FleetFlowBaseModel):
    status: Optional[BookingStatus] = None

class BookingInDBBase(BookingBase):
    id: int
    user_id: int
    status: BookingStatus
    created_at: datetime

class Booking(BookingInDBBase):
    pass
