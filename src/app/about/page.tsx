import { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "Σχετικά με το ELV8 | Η Φιλοσοφία & τα Συστατικά Μας",
  description:
    "Το ELV8 είναι ένα Focus Drink με 100mg φυσική καφεΐνη, 180mg L-θεανίνη, χολίνη, Panax Ginseng και βιταμίνες B6 & B12. Δημιουργήθηκε στην Ελλάδα. Zero Sugar. Big Ambitions.",
  alternates: {
    canonical: "https://elv8now.com/about",
  },
  openGraph: {
    title: "Σχετικά με το ELV8 | Η Φιλοσοφία & τα Συστατικά Μας",
    description:
      "Το ELV8 είναι ένα Focus Drink με 100mg φυσική καφεΐνη, 180mg L-θεανίνη, χολίνη, Panax Ginseng και βιταμίνες B6 & B12. Δημιουργήθηκε στην Ελλάδα.",
    url: "https://elv8now.com/about",
    images: [
      {
        url: "/og-elv8.jpg",
        width: 1200,
        height: 630,
        alt: "ELV8 Focus Drink",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Σχετικά με το ELV8 | Η Φιλοσοφία & τα Συστατικά Μας",
    description:
      "Το ELV8 είναι ένα Focus Drink με 100mg φυσική καφεΐνη, 180mg L-θεανίνη, χολίνη και Panax Ginseng. Zero Sugar. Big Ambitions.",
    images: ["/og-elv8.jpg"],
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
