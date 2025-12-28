// src/components/WhatsAppButton.tsx
import { siteConfig } from "@/data/siteConfig";

export default function WhatsAppButton() {
    return (
        <a
            href={`https://wa.me/${siteConfig.whatsapp}`}
            className="fixed bottom-5 right-5 bg-green-600 text-white px-4 py-3 rounded-full shadow-lg"
        >
            Chat WA
        </a>
    );
}
