from fastapi import HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from app.models import Vehicle, Driver, VehicleStatus, DriverStatus
from app.schemas_trips import TripCreate

def validate_trip_dispatch(db: Session, trip_in: TripCreate):
    # 1. Fetch related entities
    vehicle = db.query(Vehicle).filter(Vehicle.id == trip_in.vehicle_id).first()
    driver = db.query(Driver).filter(Driver.id == trip_in.driver_id).first()

    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    if not driver:
        raise HTTPException(status_code=404, detail="Driver not found")

    # 2. Validation Rules
    # ✔ Driver license check removed since expiry is no longer tracked in DB

    # ✔ Driver status = OnDuty
    if driver.status != DriverStatus.ON_DUTY:
        raise HTTPException(status_code=400, detail="Driver must be OnDuty to be dispatched")

    # ✔ Vehicle status = Available
    if vehicle.status != VehicleStatus.AVAILABLE:
        raise HTTPException(status_code=400, detail="Vehicle is not available for dispatch")

    # ✔ cargo_weight <= capacity
    if trip_in.cargo_weight > vehicle.capacity:
        raise HTTPException(status_code=400, detail=f"Cargo weight exceeds vehicle capacity ({vehicle.capacity})")

    return vehicle, driver

def handle_trip_creation(db: Session, vehicle: Vehicle, driver: Driver):
    # On Trip Dispatch constraints updates
    vehicle.status = VehicleStatus.ON_TRIP
    # Note: Driver status = ON_TRIP
    driver.status = DriverStatus.ON_TRIP
    db.add(vehicle)
    db.add(driver)
