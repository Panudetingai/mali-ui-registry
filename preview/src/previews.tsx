import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CopyCommand } from "@/components/mali/copy-command/copy-command";
import { Dot } from "@/components/mali/dot/dot";
import { EmptyState } from "@/components/mali/empty-state/empty-state";
import { Field } from "@/components/mali/field/field";
import { FlatRows } from "@/components/mali/flat-rows/flat-rows";
import { GroupLabel } from "@/components/mali/group-label/group-label";
import { HelpHint } from "@/components/mali/help-hint/help-hint";
import { IconTile } from "@/components/mali/icon-tile/icon-tile";
import { KeyValueEditor, type KeyValueRow } from "@/components/mali/key-value-editor/key-value-editor";
import { Notice } from "@/components/mali/notice/notice";
import { PageEnter } from "@/components/mali/page-enter/page-enter";
import { PageHeader } from "@/components/mali/page-header/page-header";
import { Pills } from "@/components/mali/pills/pills";
import { SearchField } from "@/components/mali/search-field/search-field";
import { SectionHeader } from "@/components/mali/section-header/section-header";
import { SectionLabel } from "@/components/mali/section-label/section-label";
import { SecretInput } from "@/components/mali/secret-input/secret-input";
import { Segmented } from "@/components/mali/segmented/segmented";
import { SettingRow } from "@/components/mali/setting-row/setting-row";
import { SettingsGroup } from "@/components/mali/settings-group/settings-group";
import { SettingsPage } from "@/components/mali/settings-page/settings-page";
import { SettingsSection } from "@/components/mali/settings-section/settings-section";
import { StatusPill } from "@/components/mali/status-pill/status-pill";
import { Step } from "@/components/mali/step/step";
import { Steps } from "@/components/mali/steps/steps";
import { Tile } from "@/components/mali/tile/tile";
import { TileBadge } from "@/components/mali/tile-badge/tile-badge";
import { TileButton } from "@/components/mali/tile-button/tile-button";
import { TileGrid } from "@/components/mali/tile-grid/tile-grid";
import { BoxIcon, MoonIcon, PlugIcon, SunIcon } from "lucide-react";
import { useState, type ReactNode } from "react";

function DemoShell({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={className ?? "rounded-xl border border-border/60 bg-card/50 p-6"}>{children}</div>
  );
}

function PillsDemo() {
  const [value, setValue] = useState<"all" | "dev" | "crm">("all");
  return (
    <Pills
      label="Filter"
      value={value}
      onChange={setValue}
      options={[
        { value: "all", label: "All", count: 12 },
        { value: "dev", label: "Development", count: 5 },
        { value: "crm", label: "CRM", count: 3 },
      ]}
    />
  );
}

function SegmentedDemo() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  return (
    <Segmented
      label="Theme"
      value={theme}
      onChange={setTheme}
      options={[
        { value: "light", label: "Light", icon: <SunIcon /> },
        { value: "dark", label: "Dark", icon: <MoonIcon /> },
      ]}
    />
  );
}

function SecretDemo() {
  const [value, setValue] = useState("sk-preview-••••••");
  return <SecretInput value={value} onChange={setValue} placeholder="API key" />;
}

function KvDemo() {
  const [rows, setRows] = useState<KeyValueRow[]>([
    { key: "API_URL", value: "https://api.example.com" },
    { key: "TOKEN", value: "secret" },
  ]);
  return (
    <KeyValueEditor
      rows={rows}
      onChange={setRows}
      keyPlaceholder="KEY"
      valuePlaceholder="Value"
      addLabel="Add variable"
    />
  );
}

function SearchDemo() {
  const [q, setQ] = useState("");
  return <SearchField value={q} onChange={setQ} placeholder="Search components…" busy={false} />;
}

function NoticeDemo() {
  const [show, setShow] = useState(true);
  if (!show) return <Button variant="outline" size="sm" onClick={() => setShow(true)}>Show notice again</Button>;
  return (
    <Notice title="Heads up" onDismiss={() => setShow(false)} action={<Button size="sm" variant="outline">Fix</Button>}>
      This is an inline info notice with dismiss.
    </Notice>
  );
}

function TilesDemo() {
  const [pick, setPick] = useState<string | null>("slack");
  return (
    <TileGrid>
      {(["slack", "github", "notion"] as const).map((id) => (
        <Tile
          key={id}
          icon={<IconTile><PlugIcon /></IconTile>}
          title={
            <>
              {id.charAt(0).toUpperCase() + id.slice(1)}{" "}
              <TileBadge tone={id === "notion" ? "dark" : "muted"}>{id === "notion" ? "NEW" : "Free"}</TileBadge>
            </>
          }
          description="Connect this service to sync settings and automations."
          meta={<Dot tone="success">Connected</Dot>}
          action={<TileButton label="Options">⋯</TileButton>}
          radio
          selected={pick === id}
          onOpen={() => setPick(id)}
        />
      ))}
    </TileGrid>
  );
}

function SettingsMiniDemo() {
  return (
    <SettingsPage>
      <PageHeader
        title="Preview settings"
        description="Composed from SettingsPage, groups, and rows."
        actions={<Button size="sm">Save</Button>}
      />
      <SettingsSection>
        <SettingsGroup title="General" description="Basics for this workspace.">
          <SettingRow label="Display name" description="Shown in the header." control={<Input defaultValue="Mali UI" className="max-w-xs" />} />
          <SettingRow label="Theme" description="System appearance." control={<SegmentedDemo />} />
        </SettingsGroup>
        <SettingsGroup title="API keys" description="Secrets for integrations." wide>
          <KvDemo />
        </SettingsGroup>
      </SettingsSection>
    </SettingsPage>
  );
}

export const PREVIEWS: Record<string, () => ReactNode> = {
  "empty-state": () => (
    <EmptyState
      icon={<BoxIcon />}
      title="Nothing here yet"
      description="Add your first integration to see tiles and status."
      action={<Button size="sm">Add integration</Button>}
    />
  ),
  "icon-tile": () => (
    <div className="flex gap-3">
      <IconTile>
        <PlugIcon />
      </IconTile>
      <IconTile className="size-14 rounded-2xl [&_svg]:size-6">
        <BoxIcon />
      </IconTile>
    </div>
  ),
  "status-pill": () => (
    <div className="flex flex-wrap gap-2">
      <StatusPill tone="success">Connected</StatusPill>
      <StatusPill tone="warning">Needs attention</StatusPill>
      <StatusPill tone="danger">Error</StatusPill>
      <StatusPill tone="neutral">Idle</StatusPill>
      <StatusPill tone="pending">Syncing</StatusPill>
    </div>
  ),
  notice: () => <NoticeDemo />,
  "copy-command": () => <CopyCommand command="bun run scripts/install.mjs empty-state --target ../my-app" />,
  "secret-input": () => <SecretDemo />,
  field: () => (
    <Field label="Webhook URL" hint="Paste the URL from your provider." optional>
      <Input placeholder="https://…" />
    </Field>
  ),
  "key-value-editor": () => <KvDemo />,
  "settings-group": () => (
    <SettingsGroup title="Notifications" description="Choose what we email you about.">
      <SettingRow label="Weekly digest" description="Summary every Monday." control={<SegmentedDemo />} />
    </SettingsGroup>
  ),
  "settings-page": () => <SettingsMiniDemo />,
  "setting-row": () => (
    <SettingRow label="Auto-save" description="Save drafts while you type." icon={<BoxIcon className="size-4" />} control={<SegmentedDemo />} />
  ),
  segmented: () => <SegmentedDemo />,
  steps: () => (
    <Steps
      steps={[
        { title: "Install", description: "Copy the component into your app." },
        { title: "Import tokens", description: "Add mali-tokens.css to your CSS entry." },
        { title: "Compose", description: "Build settings pages with the kit." },
      ]}
    />
  ),
  step: () => (
    <Step n={2} title="Connect repository" description="Link GitHub so Mali can read your project." done={false}>
      <CopyCommand command="gh auth login" />
    </Step>
  ),
  "help-hint": () => (
    <div className="flex items-center gap-2 text-sm">
      <span>Rate limit</span>
      <HelpHint label="Rate limit" text="Free tier allows 60 requests per minute. Upgrade for higher limits." />
    </div>
  ),
  "page-header": () => (
    <PageHeader
      title="Integrations"
      description="Connect apps and manage API keys."
      icon={<IconTile><PlugIcon /></IconTile>}
      actions={<Button size="sm">Add</Button>}
      back={{ label: "Settings", onClick: () => undefined }}
    />
  ),
  "section-header": () => (
    <SectionHeader title="Team" description="Members and roles." actions={<Button size="sm" variant="outline">Invite</Button>} />
  ),
  "section-label": () => (
    <SectionLabel action={<button type="button" className="text-xs text-primary hover:underline">See all</button>}>
      Active connections
    </SectionLabel>
  ),
  "group-label": () => <GroupLabel>Security</GroupLabel>,
  "settings-section": () => (
    <SettingsSection>
      <EmptyState icon={<BoxIcon />} title="Section container" description="Stacks children with gap-4." />
      <StatusPill tone="success">Ready</StatusPill>
    </SettingsSection>
  ),
  pills: () => <PillsDemo />,
  "search-field": () => <SearchDemo />,
  "tile-grid": () => <TilesDemo />,
  "tile-badge": () => (
    <div className="flex gap-2">
      <TileBadge tone="dark">NEW</TileBadge>
      <TileBadge tone="free">Free</TileBadge>
      <TileBadge tone="muted">Beta</TileBadge>
    </div>
  ),
  "tile-button": () => <TileButton label="Pin">☆</TileButton>,
  tile: () => <TilesDemo />,
  dot: () => (
    <div className="flex flex-col gap-2">
      <Dot tone="success">Online</Dot>
      <Dot tone="warning">Degraded</Dot>
      <Dot tone="neutral">Offline</Dot>
    </div>
  ),
  "flat-rows": () => (
    <FlatRows>
      <div className="flex justify-between py-3 text-sm">
        <span>Build</span>
        <StatusPill tone="success">Passing</StatusPill>
      </div>
      <div className="flex justify-between py-3 text-sm">
        <span>Preview deploy</span>
        <StatusPill tone="pending">Running</StatusPill>
      </div>
    </FlatRows>
  ),
  "page-enter": () => (
    <PageEnter>
      <DemoShell className="border-dashed">
        <p className="text-sm font-medium">Sub-page content</p>
        <p className="text-sm text-muted-foreground">Animates in on mount (reload to replay).</p>
      </DemoShell>
    </PageEnter>
  ),
};