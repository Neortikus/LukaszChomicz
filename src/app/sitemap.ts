import type { MetadataRoute } from "next";
import { routing, type AppPathname } from "@/i18n/routing";
import { getPathname } from "@/i18n/navigation";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const hidden: AppPathname[] = ["/wyzwanie/dziekuje", "/warsztat/dziekuje"];
  const plOnly: AppPathname[] = ["/wyzwanie", "/test-lidera", "/kalkulator-delegowania", "/warsztat"];
  const paths = (Object.keys(routing.pathnames) as AppPathname[]).filter((h) => !hidden.includes(h));
  return paths.map((href) => ({
    url: site.url + getPathname({ href, locale: "pl" }),
    ...(plOnly.includes(href) ? {} : { alternates: {
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, site.url + getPathname({ href, locale: l })]),
      ),
    } }),
  }));
}
