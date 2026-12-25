export type Social = { label: string; href: string | null };

/** Replace null with a full profile URL and the link becomes active. Delete a line to remove it. */
export const socials: Social[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdul-rahman-shahin/" },
  { label: "Instagram", href: null },
  { label: "Behance", href: null },
  { label: "Facebook", href: null },
];
