// sidey.config.ts

export const sideyConfig = {
  /**
   * Global SEO and Site Identity
   * -------------------------------------------------------------------------
   * These values populate your HTML meta tags, RSS feed definitions,
   * and structural header components across the template.
   */
  site: {
    // The main title displayed in browser tabs and search engine results
    title: "Compendium Notations",

    // A short fallback summary of your site used for SEO and social share cards
    description: "A minimal, content-focused Astro theme for personal sites.",

    // The production domain where your site is deployed (no trailing slash)
    url: "https://compendium-notations.vercel.app",

    // Your name, utilized in copyright strings and author meta tags
    author: "Compendium Notations",

    // The primary language attribute for HTML accessibility engines (e.g., "en", "id")
    locale: "en",
  },

  /**
   * Primary Sidebar Navigation
   * -------------------------------------------------------------------------
   * Controls the links rendered inside your fixed navigation panel.
   * You can add, reorder, or remove objects here to update your site's structure.
   */
navigation: [
  { label: "About", href: "/test" },
  <a
      href=""
      target="_blank"
      rel="noopener noreferrer"
      class="md:text-right whitespace-nowrap mt-4 text-xs opacity-75 py-0.5 text-muted-foreground transition-colors duration-200 ease-out hover:text-foreground"
    >
      Built on Astro Sidey
    </a>
  { label: "Oeuvre", href: "/oeuvre" },
  { label: "Missives", href: "/missives" },
],
}

export type SideyConfigType = typeof sideyConfig
