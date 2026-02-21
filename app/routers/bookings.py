from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.deps import get_db, get_current_user
from app.models import Booking, User, UserRole
from app.schemas import User as UserSchema
from app.schemas_bookings import Booking, BookingCreate, BookingUpdate, BookingStatus

router = APIRouter()

@router.post("/bookings", response_model=Booking)
def create_booking(
    *,
    db: Session = Depends(get_db),
    booking_in: BookingCreate,
    current_user: User = Depends(get_current_user)
) -> Any:
    """Create a new booking."""
    db_booking = Booking(
        user_id=current_user.id,
        **booking_in.model_dump()
    )
    db.add(db_booking)
    db.commit()
    db.refresh(db_booking)
    return db_booking

@router.get("/bookings", response_model=List[Booking])
def read_bookings(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
) -> Any:
    """Retrieve bookings for the current user."""
    if current_user.role == UserRole.CUSTOMER:
        bookings = db.query(Booking).filter(Booking.user_id == current_user.id).offset(skip).limit(limit).all()
    else:
        bookings = db.query(Booking).offset(skip).limit(limit).all()
    return bookings

@router.put("/bookings/{id}", response_model=Booking)
def update_booking(
    *,
    db: Session = Depends(get_db),
    id: int,
    booking_in: BookingUpdate,
    current_user: User = Depends(get_current_user)
) -> Any:
    """Update a booking."""
    booking = db.query(Booking).filter(Booking.id == id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    
    # Customers can only update their own bookings, but managers/dispatchers can update any
    if current_user.role == UserRole.CUSTOMER and booking.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    for field, value in booking_in.model_dump(exclude_unset=True).items():
        setattr(booking, field, value)
    
    db.add(booking)
    db.commit()
    db.refresh(booking)
    return booking

