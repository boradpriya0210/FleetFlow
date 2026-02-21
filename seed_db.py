from sqlalchemy.orm import Session
from app.database import SessionLocal, engine, Base
from app.models import Vehicle, Driver, Trip, User, UserRole, VehicleType, VehicleStatus, DriverStatus, TripStatus
from datetime import datetime
import json

def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # Clear existing data to avoid conflicts
    db.query(Trip).delete()
    db.query(Driver).delete()
    db.query(Vehicle).delete()
    db.query(User).delete()
    db.commit()

    # Create dummy users for testing UI roles
    users = [
        User(name="Admin Owner", email="owner@fleetflow.com", password_hash="hash", role=UserRole.OWNER),
        User(name="Manager One", email="manager@fleetflow.com", password_hash="hash", role=UserRole.MANAGER),
        User(name="Dispatcher Dan", email="dispatcher@fleetflow.com", password_hash="hash", role=UserRole.DISPATCHER),
        User(name="Driver Dave", email="driver@fleetflow.com", password_hash="hash", role=UserRole.DRIVER),
        User(name="Customer Carol", email="customer@fleetflow.com", password_hash="hash", role=UserRole.CUSTOMER),
    ]
    db.add_all(users)
    db.commit()

    # Vehicles
    vehicles = [
        Vehicle(plate_number='ABC-1234', model='Volvo FH16', type=VehicleType.TRUCK, status=VehicleStatus.ON_TRIP, capacity=25000, current_odometer=125000),
        Vehicle(plate_number='XYZ-5678', model='Mercedes Sprinter', type=VehicleType.VAN, status=VehicleStatus.AVAILABLE, capacity=3500, current_odometer=45000),
        Vehicle(plate_number='DEF-9012', model='Scania R500', type=VehicleType.TRUCK, status=VehicleStatus.IN_SHOP, capacity=24000, current_odometer=210000),
        Vehicle(plate_number='GHI-3456', model='Ford Transit', type=VehicleType.VAN, status=VehicleStatus.AVAILABLE, capacity=3000, current_odometer=12000),
        Vehicle(plate_number='JKL-7890', model='Tesla Semi', type=VehicleType.TRUCK, status=VehicleStatus.ON_TRIP, capacity=36000, current_odometer=5000),
    ]
    for v in vehicles: db.add(v)
    db.commit()

    # Drivers
    drivers = [
        Driver(name='John Doe', status=DriverStatus.ON_TRIP, license_number='DL-12345', safety_score=98),
        Driver(name='Jane Smith', status=DriverStatus.ON_DUTY, license_number='DL-67890', safety_score=95),
        Driver(name='Mike Johnson', status=DriverStatus.OFF_DUTY, license_number='DL-11223', safety_score=88),
        Driver(name='Sarah Wilson', status=DriverStatus.ON_TRIP, license_number='DL-44556', safety_score=99),
    ]
    for d in drivers: db.add(d)
    db.commit()

    # Trips
    trips = [
        Trip(
            vehicle_id=vehicles[0].id,
            driver_id=drivers[0].id,
            customer_id=users[4].id,
            status=TripStatus.DISPATCHED,
            cargo_weight=18000,
            origin='New York, NY',
            destination='Chicago, IL',
            start_time=datetime.strptime('2024-03-20T08:00:00Z', '%Y-%m-%dT%H:%M:%SZ')
        ),
        Trip(
            vehicle_id=vehicles[4].id,
            driver_id=drivers[3].id,
            customer_id=users[4].id,
            status=TripStatus.DISPATCHED,
            cargo_weight=25000,
            origin='Los Angeles, CA',
            destination='San Francisco, CA',
            start_time=datetime.strptime('2024-03-20T10:30:00Z', '%Y-%m-%dT%H:%M:%SZ')
        ),
    ]
    for t in trips: db.add(t)
    db.commit()

    print("Database seeded completely.")

if __name__ == "__main__":
    seed()
