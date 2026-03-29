import Image from "next/image";
import Link from "next/link";

export default function HistorySection() {
    return (
        <section
            id="histoire"
            className="py-24 bg-white dark:bg-background-dark"
        >
            <div className="max-w-[1440px] mx-auto px-6 lg:px-20 grid lg:grid-cols-2 gap-16 items-center">
                {/* Text */}
                <div className="space-y-8">
                    <div className="space-y-4">
                        <h2 className="font-display text-primary text-sm font-bold tracking-widest uppercase">
                            Notre Patrimoine
                        </h2>
                        <h3 className="font-display text-5xl font-bold leading-tight">
                            Une Expérience Historique
                        </h3>
                    </div>
                    <div className="space-y-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                        <p>
                            Depuis son inauguration en 1895,{" "}
                            <span className="text-primary font-bold">La Cigale</span> émerveille
                            ses visiteurs par son opulence. Chef-d&apos;œuvre de l&apos;Art Nouveau
                            nantais, la brasserie a su traverser les époques en préservant son
                            âme originelle.
                        </p>
                        <p>
                            Fréquentée par des illustres figures telles que{" "}
                            <span className="italic">Jean Cocteau</span> et{" "}
                            <span className="italic">Jacques Demy</span>, qui y tourna des scènes
                            de &ldquo;Lola&rdquo;, elle demeure un lieu de rencontre incontournable où
                            l&apos;art de vivre à la française s&apos;exprime dans chaque détail.
                        </p>
                        <p>
                            Ses céramiques colorées, ses sculptures et ses boiseries finement
                            travaillées lui ont valu d&apos;être classée{" "}
                            <span className="text-gold font-bold">Monument Historique</span> en
                            1964.
                        </p>
                    </div>
                    <Link
                        href="#"
                        className="text-primary font-bold flex items-center gap-2 group hover:gap-4 transition-all w-fit"
                    >
                        Découvrir toute l&apos;histoire
                        <span className="material-symbols-outlined transition-all group-hover:translate-x-1">
                            arrow_forward
                        </span>
                    </Link>
                </div>

                {/* Images Grid */}
                <div className="grid grid-cols-2 gap-4 h-[600px]">
                    <div className="rounded-xl overflow-hidden shadow-2xl translate-y-8 hover:translate-y-0 transition-transform duration-500 relative">
                        <Image
                            src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&q=80"
                            alt="Détails des céramiques et boiseries Art Nouveau de La Cigale Nantes"
                            fill
                            className="object-cover"
                            unoptimized
                        />
                    </div>
                    <div className="grid grid-rows-2 gap-4">
                        <div className="rounded-xl overflow-hidden shadow-2xl hover:-translate-y-2 transition-transform duration-500 relative">
                            <Image
                                src="https://images.unsplash.com/photo-1525610553991-2bede1a236e2?w=800&q=80"
                                alt="Salle intérieure de la brasserie Art Nouveau La Cigale à Nantes"
                                fill
                                className="object-cover"
                                unoptimized
                            />
                        </div>
                        <div className="rounded-xl overflow-hidden shadow-2xl hover:-translate-y-2 transition-transform duration-500 relative">
                            <Image
                                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80"
                                alt="Décoration intérieure, plafond et lustres de La Cigale Nantes"
                                fill
                                className="object-cover"
                                unoptimized
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
