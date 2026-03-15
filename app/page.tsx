// ============================================================
// PAGE.TSX — Homepage  (route: "/")
//
// In Next.js App Router, every 'page.tsx' file inside /app
// automatically becomes a ROUTE.
//   app/page.tsx        → yoursite.com/
//   app/about/page.tsx  → yoursite.com/about
//   app/contact/page.tsx → yoursite.com/contact
//
// This is a SERVER COMPONENT by default — meaning it renders
// on the server and sends plain HTML to the browser.
// That's great for performance and SEO!
//
// When you need interactivity (clicks, forms, state),
// you'll add "use client" at the top of THAT specific component.
// ============================================================

import type { Metadata } from "next";
import type { NavLink, FeatureCard } from "@/types";
// '@/' is an alias for 'src/' — configured in tsconfig.json.
// It lets us avoid messy relative paths like '../../types'.

// ---- Page-level Metadata ----
// This OVERRIDES the default title from layout.tsx for this page only.
// Result in browser tab: "Home | Kaitlin"
export const metadata: Metadata = {
  title: "Home",
};

// ---- Static Data ----
// We define our data as constants OUTSIDE the component.
// This keeps the JSX clean and makes content easy to update.
// Later, this data could come from a CMS or API.

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/new1" },
  { label: "Contact", href: "/contact" },
];

const features: FeatureCard[] = [
  {
    title: "Beautiful Design",
    description:
      "Every detail is crafted with care to create a stunning visual experience.",
    icon: "✨",
  },
  {
    title: "Fast & Reliable",
    description:
      "Built with Next.js for lightning-fast performance and rock-solid reliability.",
    icon: "⚡",
  },
  {
    title: "Easy to Reach",
    description:
      "Get in touch quickly and easily — a contact form is on the way!",
    icon: "📬",
  },
];

// ---- Homepage Component ----
 export default function HomePage() {
  return (
    // We use a React Fragment (<>) to wrap multiple sections
    // without adding an extra div to the DOM.
    <>
      {/* =====================================================
          SECTION 1: NAVIGATION BAR
          This is a temporary inline nav. Later you'll extract
          this into its own <Navbar /> component in /components.
      =====================================================++ */}
      <nav
        className="
          fixed top-0 left-0 right-0
          z-50
          flex items-center justify-between
          px-6 py-4
          bg-[var(--color-bg)]/80
          backdrop-blur-md
          border-b border-white/10
        "
        // fixed top-0 left-0 right-0 → sticks the nav to the top of the screen
        // z-50                        → keeps it above all other content
        // flex items-center justify-between → logo on left, links on right
        // px-6 py-4                   → horizontal and vertical padding
        // bg-.../80                   → semi-transparent background (80% opacity)
        // backdrop-blur-md            → frosted glass blur effect behind the nav
        // border-b border-white/10    → subtle bottom border
      >
        {/* Logo / Brand Name */}
        <span className="text-xl font-bold tracking-tight text-white">
          Kaitlin
          {/* tracking-tight = slightly tighter letter spacing — looks clean */}
        </span>

        {/* Navigation Links */}
        <ul className="flex gap-6 list-none">
          {/*
            We MAP over our navLinks array to render each link.
            This is the React way — data drives the UI.
            'key' is required by React when rendering lists.
          */}
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="
                  text-sm text-white/70
                  hover:text-white
                  transition-colors duration-200
                "
                // text-white/70   → slightly transparent white (subtle)
                // hover:text-white → full white on hover
                // transition-colors duration-200 → smooth color fade on hover
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* =====================================================
          SECTION 2: HERO
          The first thing visitors see. Goal: make an impression.
          It should clearly communicate WHO Kaitlin is and
          what action the visitor should take next (CTA button).
      ===================================================== */}
      <section
        className="
          relative
          flex flex-col items-center justify-center
          min-h-screen
          px-6 text-center
          overflow-hidden
        "
        // relative          → needed so child absolute elements position correctly
        // flex flex-col ... → centers content vertically and horizontally
        // min-h-screen      → section fills the full viewport height
        // overflow-hidden   → clips the decorative blobs so they don't cause scrollbars
      >
        {/* Decorative Background Blobs
            These are purely visual — blurred colored circles in the background.
            'aria-hidden' tells screen readers to ignore them (they're decorative). */}
        <div
          aria-hidden="true"
          className="
            absolute top-1/4 left-1/4
            w-96 h-96
            bg-indigo-500/20
            rounded-full blur-3xl
            pointer-events-none
          "
          // absolute          → positioned relative to the section
          // blur-3xl          → heavy blur creates a soft glow effect
          // pointer-events-none → mouse clicks pass through (it's just decoration)
        />
        <div
          aria-hidden="true"
          className="
            absolute bottom-1/4 right-1/4
            w-80 h-80
            bg-rose-500/20
            rounded-full blur-3xl
            pointer-events-none
          "
        />

        {/* Hero Content — sits above the blobs thanks to 'relative z-10' */}
        <div className="relative z-10 max-w-3xl">
          {/* Badge / Tag line */}
          <span
            className="
              inline-block mb-4
              px-4 py-1.5
              text-xs font-semibold uppercase tracking-widest
              text-indigo-300
              bg-indigo-500/10
              border border-indigo-500/30
              rounded-full
            "
          >
            Welcome to my world
          </span>

          {/* Main Headline */}
          <h1
            className="
              text-5xl md:text-7xl
              font-extrabold tracking-tight
              text-white
              leading-tight mb-6
            "
            // text-5xl → mobile size | md:text-7xl → desktop size
            // This is Tailwind's RESPONSIVE PREFIX pattern: md: = "at medium screens and up"
          >
            Hi, I&apos;m{" "}
            {/* &apos; is the HTML entity for an apostrophe — avoids JSX warnings */}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-rose-400">
              Kaitlin
              {/* 
                text-transparent       → hides the default text color
                bg-clip-text          → clips the background TO the text shape
                bg-gradient-to-r      → gradient goes left → right
                from-indigo-400 to-rose-400 → indigo to rose gradient
                Combined: the text itself becomes the gradient! 
              */}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-white/60 max-w-xl mx-auto mb-10 leading-relaxed">
            A short, punchy description of what Kaitlin does or offers.
            Keep it to 1–2 sentences. Make it memorable.
            {/* 
              text-white/60   → 60% opacity white — softer than the headline
              max-w-xl mx-auto → limits width and centers the paragraph
              leading-relaxed  → more line spacing = easier to read
            */}
          </p>

          {/* Call-To-Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* 
              flex-col on mobile → buttons stack vertically
              sm:flex-row        → side by side on small screens and up
            */}

            {/* Primary CTA */}
            <a
              href="tel:+1234567890"
              className="
                px-8 py-3
                bg-indigo-500 hover:bg-indigo-400
                text-white font-semibold
                rounded-full
                transition-all duration-200
                hover:shadow-lg hover:shadow-indigo-500/30
                hover:-translate-y-0.5
              "
              // hover:-translate-y-0.5 → subtle upward nudge on hover (feels alive)
              // hover:shadow-...       → glowing shadow on hover
            >
              Get in Touch
            </a>

            {/* Secondary CTA */}
            <a
              href="/about"
              className="
                px-8 py-3
                border border-white/20 hover:border-white/50
                text-white/80 hover:text-white
                font-semibold rounded-full
                transition-all duration-200
                hover:-translate-y-0.5
              "
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================
          SECTION 3: FEATURES / HIGHLIGHTS
          A quick overview of what makes Kaitlin's site/service
          stand out. Each card will become its own component later.
      ===================================================== */}
      <section className="px-6 py-24 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            What to Expect
          </h2>
          <p className="text-white/50 max-w-md mx-auto">
            Here&apos;s a glimpse of what this site has to offer.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div
          className="
            grid
            grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
            gap-6
          "
          // grid-cols-1           → 1 column on mobile
          // sm:grid-cols-2        → 2 columns on tablet
          // lg:grid-cols-3        → 3 columns on desktop
          // This is Tailwind's responsive grid — no media queries needed!
        >
          {features.map((feature) => (
            <div
              key={feature.title}
              className="
                p-6
                bg-white/5
                border border-white/10
                rounded-2xl
                hover:bg-white/10
                hover:border-white/20
                transition-all duration-300
                group
              "
              // bg-white/5    → very subtle white tint (glass card effect)
              // rounded-2xl   → nicely rounded corners
              // group         → allows child elements to react to the parent's hover
              //                 using Tailwind's 'group-hover:' prefix
            >
              {/* Icon */}
              <span className="text-3xl mb-4 block">{feature.icon}</span>

              {/* Title */}
              <h3
                className="
                  text-lg font-semibold text-white mb-2
                  group-hover:text-indigo-300
                  transition-colors duration-200
                "
                // group-hover:text-indigo-300 → title changes color when the CARD is hovered
                // This works because the parent div has the 'group' class
              >
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-white/50 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================
          SECTION 4: FOOTER
          Simple for now. You'll extract this into a <Footer />
          component later and add real links.
      ===================================================== */}
      <footer
        className="
          border-t border-white/10
          px-6 py-8
          text-center text-sm text-white/30
        "
      >
        <p>
          &copy; {new Date().getFullYear()} Kaitlin. All rights reserved.
          {/* 
            new Date().getFullYear() → dynamically shows the current year.
            No need to manually update it every January! 
          */}
        </p>
      </footer>
    </>
  );
}
