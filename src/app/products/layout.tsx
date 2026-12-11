import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Flavors & Collection | ELV8 Energy",
    description:
        "Explore all ELV8 Focus Drink flavors and multi-packs. Zero Sugar, 100mg Natural Caffeine, L-Theanine, Choline & B-Vitamins. Free shipping on orders over €65.",
    openGraph: {
        title: "Ενεργειακά Ποτά ELV8 | Focus Drink χωρίς Ζάχαρη",
        description: "Ανακαλύψτε όλες τις γεύσεις του ELV8 Focus Drink. Zero Sugar, 100mg φυσική καφεΐνη, L-θεανίνη, χολίνη & βιταμίνες.",
        url: "https://elv8now.com/products",
        images: [
            {
                url: "/og-elv8.jpg",
                width: 1200,
                height: 630,
                alt: "ELV8 Focus Drink",
            },
        ],
    },
    alternates: {
        canonical: "https://elv8now.com/products",
    },
};

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
