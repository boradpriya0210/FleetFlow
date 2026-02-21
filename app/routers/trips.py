from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import datetime

from app.core.deps import get_db, require_role, get_current_user
from app.models import Trip, Vehicle, Driver, UserRole, TripStatus, VehicleStatus, DriverStatus
from app import schemas_trips as schemas
from app.schemas import User as UserSchema
from app.services.rule_engine import validate_trip_dispatch, handle_trip_creation

router = APIRouter()

@router.post("/dispatch", response_model=schemas.Trip)
def dispatch_trip(
    *,
    db: Session = Depends(get_db),
    trip_in: schemas.TripCreate,
    current_user: UserSchema = Depends(require_role([UserRole.MANAGER, UserRole.DISPATCHER]))
) -> Any:
    """
    Create a new trip and dispatch it immediately.
    Applies rule engine validation.
    """
    # 1. Validation Logic
    vehicle, driver = validate_trip_dispatch(db, trip_in)
    
    # 2. Status Updates
    handle_trip_creation(db, vehicle, driver)
    
    # 3. Create the Trip
    db_trip = Trip(
        vehicle_id=trip_in.vehicle_id,
        driver_id=trip_in.driver_id,
        cargo_weight=trip_in.cargo_weight,
        origin=trip_in.origin,
        destination=trip_in.destination,
        status=TripStatus.DISPATCHED,
        start_odometer=vehicle.current_odometer
    )
    db.add(db_trip)
    db.commit()
    db.refresh(db_trip)
    
    return db_trip


@router.put("/{trip_id}/complete", response_model=schemas.Trip)
def complete_trip(
    *,
    db: Session = Depends(get_db),
    trip_id: int,
    end_odometer: float,
    current_user: UserSchema = Depends(require_role([UserRole.MANAGER, UserRole.DISPATCHER]))
) -> Any:
    """
    Complete a trip. Frees up the vehicle and calculates revenue.
    """
    trip = db.query(Trip).filter(Trip.id == trip_id).first()
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")
        
    if trip.status != TripStatus.DISPATCHED:
        raise HTTPException(status_code=400, detail="Only dispatched trips can be completed")
        
    if end_odometer <= trip.start_odometer:
        raise HTTPException(status_code=400, detail="End odometer must be greater than start odometer")

    # Update trip
    trip.status = TripStatus.COMPLETED
    trip.end_odometer = end_odometer
    
    # Update vehicle and driver status
    vehicle = db.query(Vehicle).filter(Vehicle.id == trip.vehicle_id).first()
    driver = db.query(Driver).filter(Driver.id == trip.driver_id).first()
    
    if vehicle:
        vehicle.status = VehicleStatus.AVAILABLE
        vehicle.current_odometer = end_odometer
        db.add(vehicle)
        
    if driver:
        # Trip Completion logic: driver status = Available
        driver.status = DriverStatus.OFF_DUTY # Using OFF_DUTY as "Available" equivalent for driver
        db.add(driver)

    db.add(trip)
    db.commit()
    db.refresh(trip)
    
    return trip


@router.get("", response_model=List[schemas.Trip])
def read_trips(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: UserSchema = Depends(get_current_user)
) -> Any:
    """Retrieve trips."""
    trips = db.query(Trip).offset(skip).limit(limit).all()
    return trips


@router.get("/my-trips", response_model=List[schemas.Trip])
def get_my_trips(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: UserSchema = Depends(get_current_user)
) -> Any:
    """
    Get trip history for the current driver.
    Drivers can only see their own trips.
    """
    # Find the driver record associated with this user
    from app.models import Driver
    driver = db.query(Driver).filter(Driver.user_id == current_user.id).first()
    
    if not driver:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Driver profile not found for current user"
        )
    
    trips = db.query(Trip).filter(Trip.driver_id == driver.id).offset(skip).limit(limit).all()
    return trips


@router.get("/assigned", response_model=List[schemas.Trip])
def get_assigned_trips(
    db: Session = Depends(get_db),
    current_user: UserSchema = Depends(get_current_user)
) -> Any:
    """
    Get assigned/dispatched trips for the current driver.
    Drivers can see trips that are dispatched to them.
    """
    from app.models import Driver
    driver = db.query(Driver).filter(Driver.user_id == current_user.id).first()
    
    if not driver:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Driver profile not found for current user"
        )
    
    trips = db.query(Trip).filter(
        Trip.driver_id == driver.id,
        Trip.status == TripStatus.DISPATCHED
    ).all()
    return trips


@router.put("/{trip_id}/accept", response_model=schemas.Trip)
def accept_trip(
    *,
    db: Session = Depends(get_db),
    trip_id: int,
    current_user: UserSchema = Depends(get_current_user)
) -> Any:
    """
    Accept a dispatched trip delivery.
    Drivers can only accept trips assigned to them.
    """
    from app.models import Driver
    driver = db.query(Driver).filter(Driver.user_id == current_user.id).first()
    
    if not driver:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Driver profile not found for current user"
        )
    
    trip = db.query(Trip).filter(
        Trip.id == trip_id,
        Trip.driver_id == driver.id
    ).first()
    
    if not trip:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Trip not found or not assigned to you"
        )
    
    if trip.status != TripStatus.DISPATCHED:
        raise HTTPException(
            status_code=status.HTTP_400_NOT_FOUND,
            detail="Only dispatched trips can be accepted"
        )
    
    # Update trip status
    trip.status = TripStatus.IN_PROGRESS
    
    # Update driver status
    driver.status = DriverStatus.ON_TRIP
    
    # Update vehicle status
    vehicle = db.query(Vehicle).filter(Vehicle.id == trip.vehicle_id).first()
    if vehicle:
        vehicle.status = VehicleStatus.ON_TRIP
    
    db.add(trip)
    db.add(driver)
    if vehicle:
        db.add(vehicle)
    
    db.commit()
    db.refresh(trip)
    return trip
