type IconProps = { className?: string; strokeWidth?: number };

function Stroke({ children, strokeWidth = 2.6, className }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const HomeIcon = (p: IconProps) => (
  <Stroke {...p}><path d="M3 12 12 4l9 8M6 10v10h12V10" /></Stroke>
);

export const GamepadIcon = (p: IconProps) => (
  <Stroke {...p}>
    <rect x="2.5" y="7" width="19" height="11" rx="5" />
    <path d="M8 10v5M5.5 12.5h5M16 11v.1M18.5 14v.1" />
  </Stroke>
);

export const MountainIcon = (p: IconProps) => (
  <Stroke {...p}><path d="M4 20 10 8l4 7 2-3 4 8z" /><path d="M12 3v2" /></Stroke>
);

export const PersonIcon = (p: IconProps) => (
  <Stroke {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-5 4-7 8-7s8 2 8 7" /></Stroke>
);

export const DownloadIcon = (p: IconProps) => (
  <Stroke {...p}><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></Stroke>
);

export const CodeIcon = (p: IconProps) => (
  <Stroke strokeWidth={3} {...p}><path d="m8 7-5 5 5 5M16 7l5 5-5 5" /></Stroke>
);

export const MailIcon = (p: IconProps) => (
  <Stroke strokeWidth={2.4} {...p}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 8 8 6 8-6" /></Stroke>
);

export const ArrowUpIcon = (p: IconProps) => (
  <Stroke strokeWidth={2.8} {...p}><path d="M12 20V5M6 11l6-6 6 6" /></Stroke>
);

export const ExternalIcon = (p: IconProps) => (
  <Stroke strokeWidth={2.4} {...p}><path d="M7 17L17 7M9 7h8v8" /></Stroke>
);

export const PlayIcon = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M5 3l12 7-12 7z" />
  </svg>
);

export const GithubIcon = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

export const LinkedinIcon = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export const GooglePlayIcon = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.2a1.49 1.49 0 0 1 0 2.576zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" />
  </svg>
);

export const ItchIcon = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M5 2.5h14l3 4.2v1.1c0 1.3-1.1 2.3-2.4 2.3-1.1 0-2-.6-2.4-1.5-.4.9-1.3 1.5-2.4 1.5s-2-.6-2.4-1.5c-.4.9-1.3 1.5-2.4 1.5s-2-.6-2.4-1.5c-.4.9-1.3 1.5-2.4 1.5C3.1 10.1 2 9.1 2 7.8V6.7l3-4.2zM4 12.2c.6.3 1.2.4 1.9.4 1.2 0 2.2-.5 3-1.2.8.7 1.8 1.2 3.1 1.2s2.3-.5 3.1-1.2c.8.7 1.8 1.2 3 1.2.7 0 1.3-.1 1.9-.4V19c0 1.1-.9 2-2 2H6c-1.1 0-2-.9-2-2v-6.8zM11 14.5v1.2h2v-1.2h-2zm0 2.2v3.3h2v-3.3h-2z"
    />
  </svg>
);

export const UnityIcon = (p: IconProps) => (
  <Stroke strokeWidth={2} {...p}>
    <path d="M12 2.5 20.5 7.4v9.2L12 21.5 3.5 16.6V7.4z" />
    <path d="M12 12v9.5M12 12 3.5 7.4M12 12l8.5-4.6" />
  </Stroke>
);
