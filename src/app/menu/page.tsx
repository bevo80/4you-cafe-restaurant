import type { Metadata } from "next";
import { MenuClient } from "@/components/MenuClient";

export const metadata: Metadata = {
  title: "قائمتنا | 4YOU",
};

export default function MenuPage() {
  return <MenuClient />;
}
