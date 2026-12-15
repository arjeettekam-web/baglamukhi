import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return {
    name: "माँ बगलामुखी हवन, नलखेड़ा – पं. ऋषभ शर्मा",
    short_name: "बगलामुखी हवन",
    description: "Maa Baglamukhi havan, puja & anushthan booking at Nalkheda (M.P.)",
    start_url: base + "/",
    scope: base + "/",
    display: "standalone",
    background_color: "#12040a",
    theme_color: "#12040a",
    lang: "hi",
    icons: [{ src: base + "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
