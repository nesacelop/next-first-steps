
import type { Metadata } from "next";

export const metadata: Metadata = {
 title: 'Precios',
 description: 'Esta es la pagina de precios',
 keywords: ['Precios Page', 'Néstor', 'información']
};

export default function PricingPage() {
    return (
        <>
            <span className="text-7xl">
                Pricing Page
            </span>
        </>
    )
}
