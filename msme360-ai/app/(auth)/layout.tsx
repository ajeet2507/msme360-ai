// TODO: Implement Auth layout wrapper
// Requirements:
//   - Center the auth card on a branded background
//   - Apply gradient or pattern background (MSME360 theme)
//   - Guard: if user IS authenticated, redirect to /dashboard
//   - No top navigation bar — clean, distraction-free auth flow

import type { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main>
      {/* TODO: Replace with branded auth background + centering wrapper */}
      {children}
    </main>
  );
}
