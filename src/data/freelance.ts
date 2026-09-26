/**
 * Freelance work. Replace `url` / `image` once available.
 * Items with `placeholder: true` show a "coming soon" state.
 */
export type Freelance = {
  title: string;
  client: string;
  description: string;
  stack: string[];
  url?: string;
  image?: string;
  placeholder?: boolean;
};

export const freelance: Freelance[] = [
  {
    title: "Aluminium Industry Website",
    client: "via Smalltowntalks",
    description: "Corporate product showcase for an aluminium manufacturer — catalogue, enquiries and responsive layouts.",
    stack: ["React", "Tailwind CSS"],
    placeholder: true,
  },
  {
    title: "Adventure Platform",
    client: "via Smalltowntalks",
    description: "Booking-focused site for an adventure / travel brand with rich imagery and fast page loads.",
    stack: ["React", "Tailwind CSS"],
    placeholder: true,
  },
  {
    title: "Smalltowntalks Official Site",
    client: "Smalltowntalks",
    description: "The agency's own website — brand story, services and portfolio.",
    stack: ["React", "Tailwind CSS"],
    placeholder: true,
  },
];

/**
 * Testimonials. The section is hidden while every entry is a placeholder,
 * so no fake quotes are ever published. Set `placeholder: false` on real ones.
 */
export type Testimonial = { quote: string; name: string; role: string; placeholder?: boolean };

export const testimonials: Testimonial[] = [
  {
    quote: "Testimonial coming soon.",
    name: "Client name",
    role: "Role, Smalltowntalks",
    placeholder: true,
  },
  {
    quote: "Testimonial coming soon.",
    name: "Manager name",
    role: "Role, GrowthPurple Technologies",
    placeholder: true,
  },
  {
    quote: "Testimonial coming soon.",
    name: "Colleague name",
    role: "Role, Pave The Way AI",
    placeholder: true,
  },
];
