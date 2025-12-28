// src/components/CTA.tsx
import { siteConfig } from "@/data/siteConfig";

export default function CTA() {
    return (
        <section className="py-20 bg-orange-600 text-white text-center px-4">
            <h2 className="text-3xl font-bold mb-4">
                Lapar? Jangan Nunggu Lama 🍗🔥
            </h2>

            <p className="text-lg mb-8">
                Pesan sekarang dan nikmati menu favorit kami hari ini juga!
            </p>

            <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                className="inline-block bg-white text-orange-600 px-8 py-4 rounded-lg font-bold text-lg"
            >
                💬 Chat WhatsApp Sekarang
            </a>
        </section>
    );
}
