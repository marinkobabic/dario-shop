/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  storage?: {
    get(key: string, shared?: boolean): Promise<{ key?: string; value?: string } | null>;
    set(key: string, value: string, shared?: boolean): Promise<unknown>;
  };
}
