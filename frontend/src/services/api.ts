import axios from 'axios';
import { Vehicle, Driver, Trip } from '../types';

const api = axios.create({
    baseURL: 'http://localhost:8000/api/v1',
});

// Optional: Add request interceptor for tokens here if Auth context exists

export const fleetApi = {
    getVehicles: () => api.get<Vehicle[]>('/fleet/vehicles').then((res) => res.data),
    getDrivers: () => api.get<Driver[]>('/fleet/drivers').then((res) => res.data),
};

export const tripsApi = {
    getTrips: () => api.get<Trip[]>('/trips').then((res) => res.data),
    getMyTrips: () => api.get<Trip[]>('/trips/my-trips').then((res) => res.data),
    getAssignedTrips: () => api.get<Trip[]>('/trips/assigned').then((res) => res.data),
    acceptTrip: (tripId: number) => api.put<Trip>(`/trips/${tripId}/accept`).then((res) => res.data),
};

export const analyticsApi = {
    getStats: () => api.get('/analytics/stats').then((res) => res.data),
};
