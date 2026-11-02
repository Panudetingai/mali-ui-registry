import { type ReactNode } from "react";

import { SectionLabel } from "../section-label/section-label";

export function GroupLabel({ children }: { children: ReactNode }) {
  return <SectionLabel>{children}</SectionLabel>;
}
