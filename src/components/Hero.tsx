// src/components/Hero.tsx
import { siteConfig } from "@/data/siteConfig";

export default function Hero() {
    return (
        <section className="min-h-screen flex items-center bg-gradient-to-b from-orange-50 to-white px-4">
            <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">

                {/* TEXT */}
                <div>
                    <span className="inline-block bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm mb-4">
                        ⭐ Rating 4.9 | Favorit Lokal
                    </span>

                    <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
                        {siteConfig.name}
                    </h1>

                    <p className="text-lg text-gray-600 mb-6">
                        {siteConfig.tagline}. Pesan mudah lewat WhatsApp, siap antar!
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <a
                            href={`https://wa.me/${siteConfig.whatsapp}`}
                            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold"
                        >
                            📲 Pesan via WhatsApp
                        </a>

                        <a
                            href="#menu"
                            className="border border-gray-300 px-6 py-3 rounded-lg font-semibold"
                        >
                            📋 Lihat Menu
                        </a>
                    </div>

                    <p className="text-sm text-gray-500 mt-4">
                        📍 {siteConfig.address} • ⏰ {siteConfig.openHours}
                    </p>
                </div>

                {/* IMAGE */}
                <div className="relative">
                    <img
                        src="/images/hero.png"
                        alt={siteConfig.name}
                        className="rounded-2xl shadow-lg"
                    />
                </div>

            </div>
        </section>
    );
}
