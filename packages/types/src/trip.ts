export type TripStatus =
  | 'requested'
  | 'accepted'
  | 'arriving'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'disputed';

// Valid transitions for the trip state machine (Section 4.3 of the build plan).
// Enforce these server-side so a trip can never skip states.
export const TRIP_TRANSITIONS: Record<TripStatus, TripStatus[]> = {
  requested: ['accepted', 'cancelled'],
  accepted: ['arriving', 'cancelled'],
  arriving: ['in_progress', 'cancelled'],
  in_progress: ['completed', 'disputed'],
  completed: ['disputed'],
  cancelled: [],
  disputed: [],
};

export type PaymentMethod = 'cash' | 'wallet' | 'card' | 'transfer';

export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface Trip {
  id: string;
  riderId: string;
  driverId: string | null;
  status: TripStatus;
  pickup: GeoPoint;
  dropoff: GeoPoint;
  requestedAt: string;
  acceptedAt: string | null;
  startedAt: string | null;
  completedAt: string | null;
  fareEstimate: number;
  fareFinal: number | null;
  distanceKm: number | null;
  durationMin: number | null;
  paymentMethod: PaymentMethod;
  cancellationReason: string | null;
  cancelledBy: 'rider' | 'driver' | 'system' | null;
}
