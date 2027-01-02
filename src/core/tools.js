// Career tools shown in the header menu and on the home page.
export const tools = [
  { path: '/tools/photo', slug: 'job-photo-signature-resize', icon: 'image', action: 'Resize image', name: 'Photo & Signature', text: 'Resize for job applications', color: '#d4a72c', ready: true },
  { path: '/tools/passport', slug: 'passport-photo-maker', icon: 'user', action: 'Crop photo', name: 'Passport Photo', text: 'Crop to the size you need', color: '#0f4c3a', ready: true },
  { path: '/tools/ats', slug: 'ats-cv-checker', icon: 'check', action: 'Check your CV', name: 'ATS Checker', text: 'Check keywords and layout', color: '#1f8a64', ready: true },
  { path: '/tools/summary', slug: 'cv-summary-checker', icon: 'pen', action: 'Check summary', name: 'Summary Checker', text: 'Improve your summary', color: '#c9466a', ready: true },
  { path: '/tools/cover-letter', slug: 'cover-letter-generator', icon: 'mail', action: 'Write a letter', name: 'Cover Letter Generator', text: 'Write a letter for any job', color: '#6a55b5', ready: true },
  { path: '/tools/banner', slug: 'linkedin-banner-maker', icon: 'image', action: 'Make a banner', name: 'LinkedIn Banner Maker', text: 'A banner for your profile', color: '#24408e', ready: true },
];

// The tool whose own address (/slug/) this is, when nothing follows it after a #.
export const toolAtAddress = ({ pathname, hash }) =>
  (hash ? undefined : tools.find((t) => pathname.replace(/\/$/, '').endsWith(`/${t.slug}`)));
