import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
    return (
        <section
            id="accueil"
            className="relative h-[85vh] min-h-[700px] flex items-center justify-center overflow-hidden"
        >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent z-10" />
                <Image
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
                    alt="Grande salle de la brasserie La Cigale à Nantes, décor Art Nouveau"
                    fill
                    className="object-cover"
                    priority
                    unoptimized
                />
            </div>

            {/* Content */}
            <div className="relative z-20 max-w-[1440px] w-full px-6 lg:px-20 text-white">
                <div className="max-w-2xl space-y-8">
                    <div className="space-y-4">
                        <span className="text-gold uppercase tracking-[0.3em] font-semibold text-sm">
                            Depuis 1895
                        </span>
                        <h1 className="font-display text-7xl lg:text-8xl font-bold leading-tight drop-shadow-lg">
                            Héritage <br />
                            <span className="text-gold italic">Art Nouveau</span>
                        </h1>
                        <p className="text-xl lg:text-2xl text-slate-200 font-light max-w-xl leading-relaxed">
                            Découvrez le joyau de Nantes, une brasserie historique au décor
                            somptueux classé monument historique.
                        </p>
                    </div>
                    <div className="flex gap-4 flex-wrap">
                        <Link
                            href="#reserver"
                            className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:-translate-y-1 shadow-xl"
                        >
                            Réserver une table
                        </Link>
                        <Link
                            href="#carte"
                            className="border border-white/50 hover:bg-white/10 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all backdrop-blur-sm"
                        >
                            Voir la carte
                        </Link>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
                <span className="material-symbols-outlined text-4xl">
                    keyboard_double_arrow_down
                </span>
            </div>
        </section>
    );
}
