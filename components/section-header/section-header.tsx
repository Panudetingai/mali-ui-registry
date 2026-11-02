import { type ReactNode } from "react";

import { PageHeader } from "../page-header/page-header";

/** A tab's title row: the same as `PageHeader`, for pages without a sub-page. */
export function SectionHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
}) {
  return <PageHeader title={title} description={description} actions={actions} />;
}
