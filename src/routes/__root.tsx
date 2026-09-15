import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { Shell } from "@/components/shell";
import { getEra } from "@/data/eras";
import { localizeEra } from "@/i18n/eras";
import { getLocale } from "@/i18n/runtime";
import { getUi } from "@/i18n/ui";
import { htmlLang } from "@/i18n/locale";
import { assetUrl } from "@/lib/assets";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => {
    const locale = getLocale();
    const t = getUi(locale);
    const era = localizeEra(getEra(""), locale);
    const title = `${era.title} · ${era.date} · ${t.appName}`;
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title },
        { name: "description", content: t.seo.defaultDescription },
        { name: "theme-color", content: "#0c0b09" },
      ],
      links: [
        { rel: "icon", type: "image/svg+xml", href: assetUrl("/favicon.svg") },
        { rel: "stylesheet", href: appCss },
        { rel: "manifest", href: assetUrl("/__grok/manifest.webmanifest") },
        { rel: "apple-touch-icon", href: assetUrl("/__grok/icon-180.png") },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Manrope:wght@400;500;600;700&display=swap",
        },
        { rel: "canonical", href: locale === "en" ? "/en" : "/ru" },
        { rel: "alternate", hrefLang: "ru", href: "/ru" },
        { rel: "alternate", hrefLang: "en", href: "/en" },
        { rel: "alternate", hrefLang: "x-default", href: "/ru" },
      ],
    };
  },
  component: RootDocument,
});

function RootDocument() {
  const locale = getLocale();
  return (
    <html lang={htmlLang(locale)} className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Shell>
            <Outlet />
          </Shell>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}
