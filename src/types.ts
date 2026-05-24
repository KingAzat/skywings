export interface Flight {
  id: string;
  airline: string;
  logo: string; // Airline logo representation
  from: string;
  fromCity: string;
  to: string;
  toCity: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  price: number;
}

export interface BookingState {
  currentStep: "search" | "results" | "seat" | "passenger" | "checkout" | "ticket";
  flightType: "oneWay" | "roundTrip";
  fromCity: string;
  toCity: string;
  departureDate: string;
  returnDate?: string;
  passengerCount: number;
  cabinClass: "economy" | "business" | "first";
  selectedFlight: Flight | null;
  passengerName: string;
  passengerEmail: string;
  passengerPassport: string;
  selectedSeat: string | null;
  discountCode: string;
  discountValue: number; // e.g. 0.20 for 20%
  bookingId: string | null;
}

export interface Destination {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  image: string;
  duration: string;
  description: string;
  tags: string[];
}
