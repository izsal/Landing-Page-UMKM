// src/components/Footer.tsx
import { siteConfig } from "@/data/siteConfig";

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer
            id="contact"
            className="bg-gray-900 text-gray-300 pt-12 pb-6 px-4"
        >
            <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

                {/* BRAND */}
                <div>
                    <h3 className="text-xl font-bold text-white mb-3">
                        {siteConfig.name}
                    </h3>
                    <p className="text-sm text-gray-400">
                        {siteConfig.tagline}
                    </p>
                </div>

                {/* INFO */}
                <div>
                    <h4 className="font-semibold text-white mb-3">
                        Informasi
                    </h4>
                    <ul className="text-sm space-y-2">
                        <li>📍 {siteConfig.address}</li>
                        <li>⏰ {siteConfig.openHours}</li>
                        <li>
                            📞{" "}
                            <a
                                href={`https://wa.me/${siteConfig.whatsapp}`}
                                className="hover:text-white"
                            >
                                WhatsApp
                            </a>
                        </li>
                    </ul>
                </div>

                {/* CTA */}
                <div>
                    <h4 className="font-semibold text-white mb-3">
                        Pesan Sekarang
                    </h4>
                    <a
                        href={`https://wa.me/${siteConfig.whatsapp}`}
                        className="inline-block bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg font-semibold text-sm"
                    >
                        💬 Chat WhatsApp
                    </a>
                </div>

            </div>

            {/* COPYRIGHT */}
            <div className="border-t border-gray-800 mt-10 pt-4 text-center text-sm text-gray-500">
                © {year} {siteConfig.name}. All rights reserved.
            </div>
        </footer>
    );
}
