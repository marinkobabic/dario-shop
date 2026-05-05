/// <reference types="vite/client" />

interface Window {
  storage?: {
    get(key: string, shared?: boolean): Promise<{ key?: string; value?: string } | null>;
    set(key: string, value: string, shared?: boolean): Promise<unknown>;
  };
}
