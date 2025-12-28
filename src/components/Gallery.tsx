// src/components/Gallery.tsx
import { gallery } from "@/data/gallery";

export default function Gallery() {
    return (
        <section id="gallery" className="py-16 px-4 bg-gray-50">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-2xl font-bold text-center mb-8">
                    Galeri Produk
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {gallery.map((img, i) => (
                        <div
                            key={i}
                            className="overflow-hidden rounded-xl"
                        >
                            <img
                                src={img}
                                alt={`Gallery ${i + 1}`}
                                className="w-full h-full object-cover hover:scale-105 transition"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
