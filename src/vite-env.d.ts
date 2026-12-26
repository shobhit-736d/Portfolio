/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FORMSPREE_ENDPOINT?: string;
  readonly VITE_SITE_URL?: string;
  readonly VITE_AVAILABILITY_TEXT?: string;
  readonly VITE_AVAILABILITY_ACTIVE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
