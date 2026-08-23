// TODO: Replace these placeholders with your real, verifiable certifications.
// Only include certifications you actually earned — never fabricate these.

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;       // e.g. "March 2024"
  credentialUrl?: string; // real verification link — only if it exists
  tags: string[];
}

// TODO: Add your real certifications here
export const certifications: Certification[] = [
  // Example structure (replace with real data):
  // {
  //   id: 'cert-1',
  //   name: 'Java Programming Certificate',
  //   issuer: 'Platform Name (e.g. Coursera / NPTEL / Udemy)',
  //   date: 'Month Year',
  //   credentialUrl: 'https://real-verification-link.com',
  //   tags: ['Java', 'Programming'],
  // },
];
