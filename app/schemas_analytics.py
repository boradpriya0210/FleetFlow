from typing import Optional, List
from app.schemas import FleetFlowBaseModel

class DashboardKPIs(FleetFlowBaseModel):
    total_vehicles: int
    active_fleet: int
    maintenance_alerts: int
    utilization_rate: float
    pending_cargo_trips: int

class OwnerDashboard(FleetFlowBaseModel):
    total_revenue: float
    fleet_utilization: float
    active_trips: int
    monthly_expenses: float
    total_vehicles: int
    vehicles_on_trip: int
    fuel_expenses: float
    maintenance_expenses: float

class MonthlyStats(FleetFlowBaseModel):
    month: str
    revenue: float
    expenses: float

class FleetOverview(FleetFlowBaseModel):
    total: int
    available: int
    on_trip: int
    in_shop: int

class DriverStats(FleetFlowBaseModel):
    id: int
    name: str
    status: str
    safety_score: float
    total_trips: int
    completed_trips: int

class VehicleROI(FleetFlowBaseModel):
    vehicle_id: int
    name: str
    total_revenue: float
    total_fuel_cost: float
    total_maintenance_cost: float
    acquisition_cost: float
    roi_percentage: float
    fuel_efficiency_km_per_liter: Optional[float] = None
