import Image from "next/image";
import { seafoodItems } from "@/data/menu";

function MenuCard({ item }: { item: (typeof seafoodItems)[0] }) {
    return (
        <div className="bg-white dark:bg-background-dark rounded-xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-800 group">
            <div className="h-64 overflow-hidden relative">
                <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    unoptimized
                />
            </div>
            <div className="p-6 space-y-3">
                <div className="flex justify-between items-start">
                    <h4 className="font-display text-xl font-bold">{item.name}</h4>
                    <span className="text-primary font-bold whitespace-nowrap ml-2">
                        {item.price}
                    </span>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                    {item.description}
                </p>
                <button className="w-full mt-4 py-2 text-primary border border-primary/20 rounded-lg hover:bg-primary hover:text-white transition-colors text-sm font-bold uppercase tracking-wider">
                    Commander
                </button>
            </div>
        </div>
    );
}

export default function SeafoodSection() {
    return (
        <section
            id="carte"
            className="py-24 bg-background-light dark:bg-slate-900/50 overflow-hidden"
        >
            <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
                {/* Header */}
                <div className="flex justify-between items-end mb-16 flex-wrap gap-6">
                    <div className="space-y-4">
                        <h2 className="font-display text-gold text-sm font-bold tracking-widest uppercase">
                            L&apos;arrivage du jour
                        </h2>
                        <h3 className="font-display text-5xl font-bold">
                            Le Banc de l&apos;Écailler
                        </h3>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 max-w-sm lg:text-right">
                        Une sélection rigoureuse de produits de la mer, livrés
                        quotidiennement par nos partenaires locaux.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {seafoodItems.map((item) => (
                        <MenuCard key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </section>
    );
}
