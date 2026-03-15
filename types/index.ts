// ============================================================
// TYPES / index.ts
// This is where we define TypeScript interfaces and types.
// Think of an interface as a "contract" — it describes the
// shape of an object so TypeScript can catch mistakes early.
//
// We're setting this up NOW so it's ready when you build
// the user form later. You'll just add more fields here.
// ============================================================

// --- User / Form Types (for future form step) ---

/**
 * Represents the data a user will submit through the form.
 * Each field has a type — string, number, boolean, etc.
 * The '?' means the field is OPTIONAL (not required).
 */
export interface UserFormData {
  firstName: string;       // Required — user's first name
  lastName: string;        // Required — user's last name
  email: string;           // Required — contact email
  phone?: string;          // Optional — phone number
  message?: string;        // Optional — message or notes
}

/**
 * Represents the state of a form submission.
 * Useful for showing loading spinners, success messages, or errors.
 */
export type FormStatus = "idle" | "loading" | "success" | "error";

// --- Navigation Types ---

/**
 * Describes a single navigation link item.
 * We'll use this to build the nav bar dynamically (no hardcoding!).
 */
export interface NavLink {
  label: string;  // The text shown to the user, e.g. "About"
  href: string;   // The URL it links to, e.g. "/about"
}

// --- Section / Content Types ---

/**
 * Describes a feature card on the homepage.
 * When you create a FeatureCard component later, it will accept this shape.
 */
export interface FeatureCard {
  title: string;
  description: string;
  icon?: string; // Optional emoji or icon name
}
