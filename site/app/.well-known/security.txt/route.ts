import { absolute } from '@/content/site';

export const dynamic = 'force-static';

/**
 * Where to report a security problem, as RFC 9116 describes. A security.txt needs a real
 * contact, and the site does not invent one: set SECURITY_CONTACT (a mailto: or https:
 * address) when building, and until then this address answers that there is none.
 */
export function GET() {
  const contact = process.env.SECURITY_CONTACT;
  if (!contact) return new Response('No security contact has been published for this site.\n', { status: 404 });
  // The file has to say when it stops being true. A build is good for most of a year.
  const expires = new Date(Date.now() + 300 * 24 * 60 * 60 * 1000).toISOString().replace(/\.\d+Z$/, 'Z');
  const body = [`Contact: ${contact}`, `Expires: ${expires}`, 'Preferred-Languages: en', `Canonical: ${absolute('/.well-known/security.txt')}`];
  return new Response(`${body.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
