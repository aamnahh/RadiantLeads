import type { InsertBooking, Booking } from "@shared/schema";

export async function createBooking(booking: InsertBooking): Promise<Booking> {
  const response = await fetch("/api/bookings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(booking),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to create booking");
  }

  return response.json();
}

export async function getAllBookings(): Promise<Booking[]> {
  const response = await fetch("/api/bookings");
  
  if (!response.ok) {
    throw new Error("Failed to fetch bookings");
  }

  return response.json();
}
