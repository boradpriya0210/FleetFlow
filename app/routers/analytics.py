from typing import Any, List, Dict
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.deps import get_db, get_current_user
from app.models import Vehicle, Trip, VehicleStatus, TripStatus
from pydantic import BaseModel

router = APIRouter()

class MonthlyExpense(BaseModel):
    month: str
    value: float

class RevenueVsExpense(BaseModel):
    name: str
    revenue: float
    expense: float

class MockStatsResponse(BaseModel):
    totalRevenue: float
    fleetUtilization: float
    activeTrips: int
    maintenanceAlerts: int
    monthlyExpenses: List[MonthlyExpense]
    revenueVsExpense: List[RevenueVsExpense]

@router.get("/stats", response_model=MockStatsResponse)
def get_dashboard_stats(
    db: Session = Depends(get_db),
    # current_user = Depends(get_current_user)  # Removed for easier testing if needed
) -> Any:
    """Retrieve high-level KPIs for the command center dashboard based on mockStats."""
    
    total_vehicles = db.query(Vehicle).count()
    active_fleet = db.query(Vehicle).filter(Vehicle.status == VehicleStatus.ON_TRIP).count()
    maintenance_alerts = db.query(Vehicle).filter(Vehicle.status == VehicleStatus.IN_SHOP).count()
    
    utilization_rate = (active_fleet / total_vehicles * 100) if total_vehicles > 0 else 0.0
    active_trips = db.query(Trip).filter(Trip.status == TripStatus.DISPATCHED).count()
    
    return {
        "totalRevenue": 125400, # Mocked for now since DB lacks revenue tracking
        "fleetUtilization": round(utilization_rate, 1),
        "activeTrips": active_trips,
        "maintenanceAlerts": maintenance_alerts,
        "monthlyExpenses": [
            {"month": 'Jan', "value": 12000},
            {"month": 'Feb', "value": 15000},
            {"month": 'Mar', "value": 11000},
            {"month": 'Apr', "value": 18000},
            {"month": 'May', "value": 14000},
            {"month": 'Jun', "value": 16000},
        ],
        "revenueVsExpense": [
            {"name": 'Week 1', "revenue": 4000, "expense": 2400},
            {"name": 'Week 2', "revenue": 3000, "expense": 1398},
            {"name": 'Week 3', "revenue": 2000, "expense": 9800},
            {"name": 'Week 4', "revenue": 2780, "expense": 3908},
        ]
    }
