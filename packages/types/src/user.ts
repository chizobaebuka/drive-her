export type UserRole = 'rider' | 'driver' | 'admin';
export type KycStatus = 'pending' | 'approved' | 'rejected';
export type DriverStatus = 'online' | 'offline' | 'on_trip';

export interface User {
  id: string;
  phone: string;
  name: string;
  email: string | null;
  role: UserRole;
  kycStatus: KycStatus;
  createdAt: string;
}

export interface Driver {
  id: string;
  userId: string;
  licenseNumber: string;
  licenseExpiry: string;
  vehicleId: string;
  fleetType: 'owned' | 'lease_to_own';
  backgroundCheckStatus: KycStatus;
  trainingCompletedAt: string | null;
  currentStatus: DriverStatus;
  walletBalance: number;
  ratingAvg: number;
  totalTrips: number;
}

export interface Rider {
  id: string;
  userId: string;
  walletBalance: number;
  ratingAvg: number;
  totalTrips: number;
  homeAddress: string | null;
}
