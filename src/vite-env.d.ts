/// <reference types="vite/client" />
/// <reference types="mdui/jsx.en.d.ts" />

interface ImportMetaEnv {
  readonly VITE_TOOLBOX_ENTRY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
