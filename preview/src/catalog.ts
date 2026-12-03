export type ManifestEntry = {
  name: string;
  file: string;
  deps: { npm: string[]; shadcn: string[]; internal: string[] };
  description: string;
};

export const REGISTRY_REPO = "https://github.com/Panudetingai/mali-ui-registry";
export const INSTALL_CMD = "bun run scripts/install.mjs";

export function installCommand(name: string) {
  return `${INSTALL_CMD} ${name} --target /path/to/your-project`;
}

export function importPath(name: string) {
  const pascal = name
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("");
  return `import { ${pascal} } from "@/components/mali/${name}/${name}";`;
}

export function readmeUrl(name: string) {
  return `${REGISTRY_REPO}/blob/main/components/${name}/README.md`;
}

export function sourceUrl(name: string) {
  return `${REGISTRY_REPO}/blob/main/components/${name}/${name}.tsx`;
}