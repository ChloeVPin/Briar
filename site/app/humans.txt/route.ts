import { site } from '@/content/site';

export const dynamic = 'force-static';

/** Who and what the site is made of, for people who look. See humanstxt.org. */
export function GET() {
  const body = `/* TEAM */

Made by: ${site.author.handle}
${site.author.url}

/* THANKS */

Behaviour and accessibility: Base UI ${site.baseUi}, MIT
https://base-ui.com

Typeface: Allo by Josh Puckett, SIL Open Font License 1.1
https://allo.joshpuckett.me

Default icons: IconMCP, MIT, Copyright (c) 2026 UI8
https://iconmcp.com

Photographs in the print studio: NASA Earth Observatory, from USGS Landsat observations.
Sandscapes of the Namib Desert by Joshua Stevens. Fans of the Arctic by Lauren Dauphin.
https://earthobservatory.nasa.gov

/* SITE */

Language: English
Built with: Next.js, React, Base UI, Shiki
Made of: the components it documents
Colour: follows your system, light or dark
Motion: follows your system, and can be turned off with one token
For programs that read: /llms.txt
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
