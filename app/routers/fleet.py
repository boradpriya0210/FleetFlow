from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.deps import get_db, get_current_user, require_role
from app.models import Vehicle, Driver, UserRole, VehicleStatus
from app.schemas import User as UserSchema
from app import schemas_fleet as schemas

router = APIRouter()

# ----------------- VEHICLE ENDPOINTS -----------------
@router.post("/vehicles", response_model=schemas.Vehicle)
def create_vehicle(
    *,
    db: Session = Depends(get_db),
    vehicle_in: schemas.VehicleCreate,
    current_user: UserSchema = Depends(require_role([UserRole.MANAGER, UserRole.DISPATCHER]))
) -> Any:
    """Create a new vehicle."""
    vehicle = db.query(Vehicle).filter(Vehicle.plate_number == vehicle_in.plate_number).first()
    if vehicle:
        raise HTTPException(status_code=400, detail="Vehicle with this license plate already exists.")
    
    db_vehicle = Vehicle(**vehicle_in.model_dump())
    db.add(db_vehicle)
    db.commit()
    db.refresh(db_vehicle)
    return db_vehicle

@router.get("/vehicles", response_model=List[schemas.Vehicle])
def read_vehicles(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: UserSchema = Depends(get_current_user)
) -> Any:
    """Retrieve vehicles."""
    vehicles = db.query(Vehicle).offset(skip).limit(limit).all()
    return vehicles

@router.delete("/vehicles/{id}", response_model=schemas.Vehicle)
def delete_vehicle(
    *,
    db: Session = Depends(get_db),
    id: int,
    current_user: UserSchema = Depends(require_role([UserRole.MANAGER]))
) -> Any:
    """Soft delete a vehicle (set status to RETIRED)."""
    vehicle = db.query(Vehicle).filter(Vehicle.id == id).first()
    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    
    vehicle.status = VehicleStatus.RETIRED
    db.add(vehicle)
    db.commit()
    db.refresh(vehicle)
    return vehicle

# ----------------- DRIVER ENDPOINTS -----------------
@router.post("/drivers", response_model=schemas.Driver)
def create_driver(
    *,
    db: Session = Depends(get_db),
    driver_in: schemas.DriverCreate,
    current_user: UserSchema = Depends(require_role([UserRole.MANAGER]))
) -> Any:
    """Create new driver."""
    driver = db.query(Driver).filter(Driver.license_number == driver_in.license_number).first()
    if driver:
        raise HTTPException(status_code=400, detail="Driver with this license number already exists.")
    
    db_driver = Driver(**driver_in.model_dump())
    db.add(db_driver)
    db.commit()
    db.refresh(db_driver)
    return db_driver

@router.get("/drivers", response_model=List[schemas.Driver])
def read_drivers(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: UserSchema = Depends(get_current_user)
) -> Any:
    """Retrieve drivers."""
    drivers = db.query(Driver).offset(skip).limit(limit).all()
    return drivers
