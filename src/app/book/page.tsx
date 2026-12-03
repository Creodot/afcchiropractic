import type { Metadata } from "next";
import { BookingForm } from "@/components/BookingForm";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Book a Chiropractor Appointment Online",
  description:
    "Request a new patient chiropractic appointment at any of AFC's 9 Phoenix-area clinics. We'll call to confirm your visit and verify your insurance.",
  path: "/book",
});

export default function BookPage() {
  return (
    <section data-focus-page className="flex min-h-dvh flex-col pt-[var(--header-h)]">
      <h1 className="sr-only">Book a chiropractic appointment at AFC</h1>
      <BookingForm />
    </section>
  );
}
