export type Testimonial = {
  quote: string;
  name: string;
  /** For example "Founder, Company name" */
  role: string;
};

/**
 * Genuine testimonials only, used with the person's permission.
 * The homepage section stays hidden until the first one is added:
 *
 *   { quote: "Their exact words.", name: "Full name", role: "Role, Company" },
 */
export const testimonials: Testimonial[] = [];
