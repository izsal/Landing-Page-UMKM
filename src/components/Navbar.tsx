// src/components/Navbar.tsx
import { siteConfig } from "@/data/siteConfig";

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 bg-white border-b">
            <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">

                {/* BRAND */}
                <div className="font-bold text-lg">
                    {siteConfig.name}
                </div>

                {/* MENU */}
                <nav className="hidden md:flex gap-6 text-sm font-medium">
                    <a href="#menu" className="hover:text-orange-600">
                        Menu
                    </a>
                    <a href="#gallery" className="hover:text-orange-600">
                        Galeri
                    </a>
                    <a href="#contact" className="hover:text-orange-600">
                        Kontak
                    </a>
                </nav>

                {/* CTA */}
                <a
                    href={`https://wa.me/${siteConfig.whatsapp}`}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold"
                >
                    WhatsApp
                </a>
            </div>
        </header>
    );
}
