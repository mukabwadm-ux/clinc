// Route group so not-found.tsx sits below the [lang] root layout; Next.js
// does not use a not-found boundary placed beside the root layout itself.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return children
}
