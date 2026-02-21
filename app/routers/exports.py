import csv
import io
from typing import Any
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from reportlab.pdfgen import canvas

from app.core.deps import get_db, require_role, get_current_user
from app.models import Vehicle, Trip, UserRole
from app.schemas import User as UserSchema

router = APIRouter()

@router.get("/export/csv/vehicles")
def export_vehicles_csv(
    db: Session = Depends(get_db),
    current_user: UserSchema = Depends(require_role([UserRole.MANAGER, UserRole.ANALYST]))
) -> Any:
    """Export the vehicle registry to a CSV."""
    vehicles = db.query(Vehicle).all()
    
    stream = io.StringIO()
    writer = csv.writer(stream)
    writer.writerow(["ID", "Name", "License Plate", "Status", "Odometer"])
    
    for v in vehicles:
        writer.writerow([v.id, v.name, v.license_plate, v.status.value, v.odometer])
        
    stream.seek(0)
    response = StreamingResponse(iter([stream.getvalue()]), media_type="text/csv")
    response.headers["Content-Disposition"] = "attachment; filename=vehicles_export.csv"
    return response

@router.get("/export/pdf/trips")
def export_trips_pdf(
    db: Session = Depends(get_db),
    current_user: UserSchema = Depends(require_role([UserRole.MANAGER, UserRole.ANALYST]))
) -> Any:
    """Generate a PDF report of latest trips using pure Python."""
    trips = db.query(Trip).limit(20).all()
    
    buffer = io.BytesIO()
    p = canvas.Canvas(buffer)
    
    p.drawString(100, 800, "FleetFlow Trip Report")
    p.drawString(100, 780, "=" * 40)
    
    y = 750
    for trip in trips:
        if y < 100:
            p.showPage()
            y = 800
        p.drawString(100, y, f"Trip #{trip.id}: {trip.origin} -> {trip.destination} | Status: {trip.status.value}")
        y -= 20
        
    p.showPage()
    p.save()
    
    buffer.seek(0)
    response = StreamingResponse(buffer, media_type="application/pdf")
    response.headers["Content-Disposition"] = "attachment; filename=trips_report.pdf"
    return response
