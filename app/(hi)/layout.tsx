import type { ReactNode } from "react";
import Root, { baseMetadata, baseViewport } from "@/components/Root";

export const metadata = baseMetadata;
export const viewport = baseViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return <Root lang="hi">{children}</Root>;
}
