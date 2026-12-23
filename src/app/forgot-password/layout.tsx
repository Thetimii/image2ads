import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/seo";

// The page itself is a client component and cannot export metadata.
export const metadata = pageMetadata({
  path: "/forgot-password",
  title: "Forgot Your Password? | Image2Ad",
  description: "Get a link to set a new password for your Image2Ad account.",
  index: false,
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
