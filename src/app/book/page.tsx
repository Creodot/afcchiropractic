import type { Metadata } from "next";
import { BookingForm } from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Request a new patient appointment at any of AFC's 9 Phoenix-area chiropractic and physical medicine clinics. We'll call to confirm and verify your insurance.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <section data-focus-page className="flex min-h-dvh flex-col pt-[var(--header-h)]">
      <h1 className="sr-only">Book your first visit</h1>
      <BookingForm />
    </section>
  );
}
