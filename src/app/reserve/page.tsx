import type { Metadata } from "next";
import { ReserveClient } from "@/components/ReserveClient";

export const metadata: Metadata = {
  title: "حجز طاولة | 4YOU",
};

export default function ReservePage() {
  return <ReserveClient />;
}
