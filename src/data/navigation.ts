export interface NavLink {
    label: string;
    href: string;
}

export const navLinks: NavLink[] = [
    { label: "L'Histoire", href: "#histoire" },
    { label: "La Carte", href: "#carte" },
    { label: "Réserver", href: "#reserver" },
    { label: "Galerie", href: "#galerie" },
    { label: "Contact", href: "#contact" },
];

export const footerNavLinks: NavLink[] = [
    { label: "Notre Carte", href: "#carte" },
    { label: "Réserver une table", href: "#reserver" },
    { label: "L'Histoire", href: "#histoire" },
    { label: "Galerie Photo", href: "#galerie" },
    { label: "Offrir un coffret", href: "#" },
];

export const footerInfoLinks: NavLink[] = [
    { label: "Contact", href: "#contact" },
    { label: "Recrutement", href: "#" },
    { label: "Mentions Légales", href: "#" },
    { label: "Confidentialité", href: "#" },
    { label: "Presse", href: "#" },
];
