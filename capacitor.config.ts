import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.plazza.app",
  appName: "Plazza",
  webDir: "capacitor-web",
  server: {
    url: "https://atlas-global.tenure-vault.workers.dev",
    cleartext: false,
    allowNavigation: [
      "atlas-global.tenure-vault.workers.dev",
      "*.supabase.co",
    ],
  },
  ios: {
    contentInset: "automatic",
    allowsLinkPreview: false,
  },
  android: {
    allowMixedContent: false,
  },
};

export default config;
