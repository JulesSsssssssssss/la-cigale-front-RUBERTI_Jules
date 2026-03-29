export interface MenuItem {
    id: string;
    name: string;
    price: string;
    description: string;
    image: string;
    imageAlt: string;
}

export const seafoodItems: MenuItem[] = [
    {
        id: "plateau-royal",
        name: "Plateau Royal",
        price: "95,00 €",
        description:
            "Sélection de fruits de mer premium : Homard, Huîtres, Langoustines et Crevettes.",
        image:
            "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=800&q=80",
        imageAlt: "Plateau royal de fruits de mer, homard, huîtres et langoustines",
    },
    {
        id: "sole-meuniere",
        name: "Sole Meunière",
        price: "38,00 €",
        description:
            "Précieuse sole de petit bateau, préparée façon meunière traditionnelle au beurre salé.",
        image:
            "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&q=80",
        imageAlt: "Sole meunière dorée au beurre salé servie avec du citron",
    },
    {
        id: "huitres-creuses",
        name: "Huîtres Creuses",
        price: "24,00 €",
        description:
            "La douzaine, n°3 Spéciales d'Utah Beach, charnues et iodées à souhait.",
        image:
            "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=800&q=80",
        imageAlt: "Huîtres fraîches sur lit de glace avec citron",
    },
    {
        id: "tartare-thon",
        name: "Tartare de Thon",
        price: "22,00 €",
        description:
            "Thon Albacore coupé au couteau, gingembre frais, mangue et huile de sésame.",
        image:
            "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
        imageAlt: "Tartare de thon albacore avec gingembre, mangue et huile de sésame",
    },
];
