import Image from "next/image";

export default function LocationSection() {
    return (
        <section
            id="contact"
            className="py-24 bg-white dark:bg-background-dark"
        >
            <div className="max-w-[1440px] mx-auto px-6 lg:px-20 grid lg:grid-cols-5 gap-0 rounded-3xl overflow-hidden shadow-2xl">
                {/* Info Panel */}
                <div className="lg:col-span-2 bg-primary text-white p-12 flex flex-col justify-between">
                    <div className="space-y-8">
                        <h3 className="font-display text-4xl font-bold">Nous Trouver</h3>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <span className="material-symbols-outlined text-gold flex-shrink-0">
                                    location_on
                                </span>
                                <div>
                                    <p className="font-bold mb-1">Adresse</p>
                                    <p className="text-slate-200">
                                        4 Place Graslin,
                                        <br />
                                        44000 Nantes, France
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <span className="material-symbols-outlined text-gold flex-shrink-0">
                                    schedule
                                </span>
                                <div>
                                    <p className="font-bold mb-1">Horaires</p>
                                    <p className="text-slate-200">
                                        Ouvert tous les jours
                                        <br />
                                        de 07h30 à 00h30
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <span className="material-symbols-outlined text-gold flex-shrink-0">
                                    call
                                </span>
                                <div>
                                    <p className="font-bold mb-1">Réservations</p>
                                    <p className="text-slate-200">+33 2 40 69 76 09</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-4 mt-8">
                        <a
                            href="https://maps.google.com/?q=La+Cigale,+4+Place+Graslin,+Nantes"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white text-primary px-6 py-3 rounded-lg font-bold hover:bg-gold hover:text-white transition-all"
                        >
                            Itinéraire
                        </a>
                        <a
                            href="tel:+33240697609"
                            className="border border-white/30 hover:bg-white/10 px-6 py-3 rounded-lg font-bold transition-all text-white"
                        >
                            Nous appeler
                        </a>
                    </div>
                </div>

                {/* Map */}
                <div className="lg:col-span-3 min-h-[500px] relative">
                    <div className="absolute inset-0 grayscale contrast-125 opacity-90">
                        <Image
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAl6XCpIQRN7peoo31vxsl2GGP16a7sKcwuzfa7vMTQobqx17pnB2UCzQ09krNlUz6l5rfP8EiCH8LsFt1iKrrKqGSVjTeqSRloKFkSyLl10fHstbPyUNKNHl9O--mxftg5LZCpwDJjBu-fGhCvEYdVuu0p2uNXZlLesZLHJSBImGRVjnE-n7cPP-i63YEd5WSqPyG4xlEf-Y-BngAUuM1RnZyXLeVlCG05jfDn2qzHw0nfFA23Zfw0DjYz1yfB44FYOG87lcBbdlgC"
                            alt="Map of Nantes center near Place Graslin"
                            fill
                            className="object-cover"
                            unoptimized
                        />
                    </div>
                    {/* Animated marker */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <div className="relative">
                            <div className="size-8 bg-primary rounded-full animate-ping absolute opacity-75" />
                            <div className="size-8 bg-primary rounded-full relative z-10 border-4 border-white flex items-center justify-center">
                                <span className="material-symbols-outlined text-white text-sm">
                                    restaurant
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
