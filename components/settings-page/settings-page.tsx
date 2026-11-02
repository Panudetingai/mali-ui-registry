import { type ReactNode } from "react";

/** A settings page: its header, then sections. */
export function SettingsPage({ children }: { children: ReactNode }) {
  return <div className="flex flex-col [&>header]:pb-7">{children}</div>;
}
