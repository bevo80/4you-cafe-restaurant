import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "4YOU Cafe & Restaurant | المنيو والحجز",
};

export default function HomePage() {
  return <HomeClient />;
}
