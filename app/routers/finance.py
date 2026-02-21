from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.deps import get_db, require_role, get_current_user
from app.models import MaintenanceLog, FuelLog, Vehicle, UserRole, VehicleStatus
from app.schemas import User as UserSchema
from app import schemas_trips as schemas

router = APIRouter()

# ----------------- MAINTENANCE LOG ENDPOINTS -----------------
@router.post("/maintenance", response_model=schemas.MaintenanceLog)
def create_maintenance_log(
    *,
    db: Session = Depends(get_db),
    log_in: schemas.MaintenanceLogCreate,
    current_user: UserSchema = Depends(require_role([UserRole.MANAGER]))
) -> Any:
    """Create a maintenance log. Sets vehicle status to InShop."""
    vehicle = db.query(Vehicle).filter(Vehicle.id == log_in.vehicle_id).first()
    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")
        
    db_log = MaintenanceLog(**log_in.model_dump())
    db.add(db_log)
    
    # Update vehicle status
    vehicle.status = VehicleStatus.IN_SHOP
    db.add(vehicle)
    
    db.commit()
    db.refresh(db_log)
    return db_log
    
@router.put("/maintenance/{log_id}/complete")
def complete_maintenance(
    *,
    db: Session = Depends(get_db),
    log_id: int,
    current_user: UserSchema = Depends(require_role([UserRole.MANAGER]))
) -> Any:
    """Complete a maintenance task. Sets vehicle status back to Available."""
    log = db.query(MaintenanceLog).filter(MaintenanceLog.id == log_id).first()
    if not log:
        raise HTTPException(status_code=404, detail="Maintenance Log not found")
        
    vehicle = db.query(Vehicle).filter(Vehicle.id == log.vehicle_id).first()
    if vehicle:
        vehicle.status = VehicleStatus.AVAILABLE
        db.add(vehicle)
        
    db.commit()
    return {"message": "Maintenance completed"}


@router.get("/maintenance", response_model=List[schemas.MaintenanceLog])
def read_maintenance_logs(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: UserSchema = Depends(get_current_user)
) -> Any:
    """Retrieve maintenance logs."""
    logs = db.query(MaintenanceLog).offset(skip).limit(limit).all()
    return logs


# ----------------- FUEL LOG ENDPOINTS -----------------
@router.post("/fuel", response_model=schemas.FuelLog)
def create_fuel_log(
    *,
    db: Session = Depends(get_db),
    log_in: schemas.FuelLogCreate,
    current_user: UserSchema = Depends(require_role([UserRole.MANAGER, UserRole.DISPATCHER]))
) -> Any:
    """Create a new fuel log."""
    vehicle = db.query(Vehicle).filter(Vehicle.id == log_in.vehicle_id).first()
    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")
        
    db_log = FuelLog(**log_in.model_dump())
    db.add(db_log)
    db.commit()
    db.refresh(db_log)
    return db_log


@router.get("/fuel", response_model=List[schemas.FuelLog])
def read_fuel_logs(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: UserSchema = Depends(get_current_user)
) -> Any:
    """Retrieve fuel logs."""
    logs = db.query(FuelLog).offset(skip).limit(limit).all()
    return logs
