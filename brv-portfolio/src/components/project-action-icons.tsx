export function WebsiteClickIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" className={className} aria-hidden="true" focusable="false">
      <path d="M39.93 55.72A24.86 24.86 0 1 1 56.86 32.15a37.24 37.24 0 0 1-.73 6" />
      <path d="M37.86 51.1A47 47 0 0 1 32 56.7" />
      <path d="M32 7a34.14 34.14 0 0 1 11.57 23 34.07 34.07 0 0 1 .09 4.85" />
      <path d="M32 7a34.09 34.09 0 0 0-11.69 25.46c0 16.2 7.28 21 11.66 24.24" />
      <line x1="10.37" y1="19.9" x2="53.75" y2="19.9" />
      <line x1="32" y1="6.99" x2="32" y2="56.7" />
      <line x1="11.05" y1="45.48" x2="37.04" y2="45.48" />
      <line x1="7.14" y1="32.46" x2="56.86" y2="31.85" />
      <path d="m53.57 57 4.43-4.44-8-8 4.55-2.91a.38.38 0 0 0-.12-.7l-15.29-3.58a.39.39 0 0 0-.46.46L42 53.41a.39.39 0 0 0 .71.13L45.57 49Z" />
    </svg>
  );
}

export function GitHubIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 2A10 10 0 0 0 8.84 21.5c.5.08.66-.23.66-.5v-1.69C6.73 19.91 6.14 18 6.14 18A2.69 2.69 0 0 0 5 16.5c-.91-.62.07-.6.07-.6a2.1 2.1 0 0 1 1.53 1 2.15 2.15 0 0 0 2.91.83 2.16 2.16 0 0 1 .63-1.34C8 16.17 5.62 15.31 5.62 11.5a3.87 3.87 0 0 1 1-2.71 3.58 3.58 0 0 1 .1-2.64s.84-.27 2.75 1a9.63 9.63 0 0 1 5 0c1.91-1.29 2.75-1 2.75-1a3.58 3.58 0 0 1 .1 2.64 3.87 3.87 0 0 1 1 2.71c0 3.82-2.34 4.66-4.57 4.91a2.39 2.39 0 0 1 .69 1.85V21c0 .27.16.59.67.5A10 10 0 0 0 12 2Z" />
    </svg>
  );
}
