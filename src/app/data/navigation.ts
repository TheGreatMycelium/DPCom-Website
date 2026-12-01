export interface NavLink {
    path: string;
    label: string;
}

export const NAV_LINKS: NavLink[] = [
    { path: '/', label: 'Accueil' },
    { path: '/ssi', label: 'SSI' },
    { path: '/esser', label: 'ESSER' },
    { path: '/partners', label: 'Partenaires' },
    { path: '/contact', label: 'Contact' }
]
