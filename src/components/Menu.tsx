// src/components/Menu.tsx
import { menu } from "@/data/menu";

export default function Menu() {
    return (
        <section id="menu" className="py-16 px-4">
            <h2 className="text-2xl font-bold text-center mb-8">
                Menu Kami
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
                {menu.map((item) => (
                    <div
                        key={item.name}
                        className="border rounded-lg p-4 text-center"
                    >
                        <img src={item.image} alt={item.name} className="mb-4" />
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-green-600">Rp {item.price}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
