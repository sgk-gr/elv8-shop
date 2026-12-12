import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Συχνές Ερωτήσεις (FAQ)",
    description:
        "Answers to frequently asked questions about ELV8 Focus Drink, orders, shipping, payment methods, and returns. Delivery in 2-4 business days, shipping €2 with Box Now and free shipping over €40.",
    openGraph: {
        title: "Frequently Asked Questions | ELV8 Energy",
        description: "Find answers to questions about orders, shipping, and ELV8 products.",
        url: "https://elv8now.com/faq",
        images: ["/og-elv8.jpg"],
    },
    alternates: { canonical: "https://elv8now.com/faq" },
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
