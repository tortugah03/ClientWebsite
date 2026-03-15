// ============================================================
// LAYOUT.TSX — Root Layout
//
// In Next.js App Router, layout.tsx is the WRAPPER for every
// page in your app. Think of it like a picture frame —
// the frame (layout) stays the same, only the picture (page) changes.
//
// This is where you put things that appear on EVERY page:
//   - <html> and <body> tags
//   - Global fonts
//   - Navigation bar (when you build it)
//   - Footer (when you build it)
// ============================================================

import type { Metadata } from "next";
// Metadata is a Next.js type that helps us define SEO tags
// (title, description, etc.) in a type-safe way.

import { Inter } from "next/font/google";
// next/font/google lets us load Google Fonts with zero layout shift.
// Next.js downloads and self-hosts the font automatically — no CDN needed.

import "./globals.css";
// This imports our global CSS (including Tailwind) into the entire app.

// ---- Font Setup ----
// We initialize the Inter font with the Latin subset.
// The 'variable' option creates a CSS variable we can reference in Tailwind.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter", // Creates a CSS variable: var(--font-inter)
});

// ---- Metadata (SEO) ----
// Next.js reads this object and injects the correct <meta> tags into <head>.
// Update these with Kaitlin's real info!
export const metadata: Metadata = {
  title: {
    default: "Kaitlin | Welcome",         // Default tab title
    template: "%s | Kaitlin",             // Other pages: "About | Kaitlin"
  },
  description: "Welcome to Kaitlin's official website.", // SEO description
  keywords: ["Kaitlin", "portfolio", "website"],         // SEO keywords
};

// ---- Root Layout Component ----
// 'children' represents whatever page is currently being shown.
// RootLayout MUST return an <html> tag — Next.js requires this.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode; // ReactNode = anything React can render
}) {
  return (
    <html
      lang="en"
      className={inter.variable}
      // We attach the font CSS variable to <html> so it's available everywhere.
    >
      <body
        className="
          bg-[var(--color-bg)]
          text-[var(--color-text)]
          font-sans
          antialiased
          min-h-screen
        "
        // bg-[var(--color-bg)]  → uses our CSS variable for background
        // text-[var(--color-text)] → uses our CSS variable for text color
        // font-sans             → applies the default sans-serif font stack
        // antialiased           → makes text edges smoother (looks sharper)
        // min-h-screen          → body is at least the full viewport height
      >
        {/* 
          FUTURE COMPONENTS GO HERE:
          <Navbar />   ← you'll create this component later
        */}

        {/* 'main' is the semantic HTML tag for the page's primary content */}
        <main>{children}</main>

        {/* 
          <Footer />   ← you'll create this component later
        */}
      </body>
    </html>
  );
}
