import { SITE_NAME } from "@/utils/siteConfig";

export const metadata = {
  title: "Settings",
  description: `Manage playback and preferences on ${SITE_NAME}.`,
  robots: { index: false, follow: true },
};

export default function SettingsLayout({ children }) {
  return <>{children}</>;
}
