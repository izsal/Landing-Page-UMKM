// src/components/Testimonials.tsx
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
    return (
        <section className="py-16 px-4">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-2xl font-bold text-center mb-10">
                    Kata Pelanggan Kami
                </h2>

                <div className="grid md:grid-cols-2 gap-6">
                    {testimonials.map((item, i) => (
                        <div
                            key={i}
                            className="border rounded-xl p-6 shadow-sm"
                        >
                            <p className="text-gray-600 mb-4">
                                “{item.message}”
                            </p>

                            <div className="flex items-center justify-between">
                                <span className="font-semibold">
                                    {item.name}
                                </span>
                                <span className="text-yellow-500">
                                    {"⭐".repeat(item.rating)}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
