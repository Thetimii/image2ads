import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/seo";

// The page itself is a client component and cannot export metadata.
export const metadata = pageMetadata({
  path: "/signup",
  title: "Create a Free Account | Image2Ad",
  description: "Create your Image2Ad account and turn 3 product photos into ads for free. No card required.",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
