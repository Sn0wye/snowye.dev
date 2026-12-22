import type { Messages } from '@/i18n/messages';

/**
 * The pages a visitor can go to from anywhere, in nav order. The home page
 * and the header both read this list, so a new page shows up in both.
 */
export const getPages = (t: Messages) =>
  [
    { label: t.common.navbar.about, href: '/about' },
    { label: t.common.navbar.projects, href: '/projects' },
    { label: t.common.navbar.craft, href: '/craft' },
    { label: 'CV', href: '/cv' },
    { label: t.common.navbar.mcp, href: '/mcp' },
    { label: t.common.navbar.contact, href: '/contact' }
  ] as const;
