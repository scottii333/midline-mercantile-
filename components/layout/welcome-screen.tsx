import Image from "next/image";

import { COMPANY } from "@/content/company";
import { getLocale } from "@/lib/i18n/locale";
import { SITE } from "@/lib/site-config";

/**
 * Welcome on every full load: logo and name over a drawing midline, then the two halves part. All motion
 * is CSS (see `.welcome` in globals.css); it is hidden from assistive tech and never blocks
 * the page for longer than about two seconds, with or without JavaScript.
 */
export async function WelcomeScreen() {
  const locale = await getLocale();
  return (
    <div id="welcome" data-bleed aria-hidden="true" className="welcome on-dark">
      <div className="welcome-panel welcome-panel-top" />
      <div className="welcome-panel welcome-panel-bottom" />
      <div className="welcome-core">
        <span className="welcome-line" />
        <span className="welcome-logo">
          <span className="welcome-orbit" />
          <Image src={SITE.logo} alt="" width={96} height={96} unoptimized className="size-24" />
        </span>
        <p className="welcome-name">{COMPANY.name[locale]}</p>
      </div>
    </div>
  );
}
