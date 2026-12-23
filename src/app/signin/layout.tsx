import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/seo";

// The page itself is a client component and cannot export metadata.
export const metadata = pageMetadata({
  path: "/signin",
  title: "Log In | Image2Ad",
  description: "Log in to your Image2Ad workspace.",
  index: false,
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
