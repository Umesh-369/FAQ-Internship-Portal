type Search = Promise<{ callbackUrl?: string | string[] }>;

export type AuthPageProps = { searchParams: Search };

// Only allow the portal's protected paths. Never pass user-supplied URLs to navigation.
export async function destinationFor(search: Search, admin = false) {
  const { callbackUrl } = await search;
  if (typeof callbackUrl !== 'string') return;
  const path = callbackUrl.split('?')[0];
  const allowed = admin
    ? ['/admin/dashboard', '/admin/faqs', '/admin/queries', '/admin/users', '/admin/suggestions']
    : ['/dashboard', '/raise-query', '/suggest-faq', '/query-status'];
  if (allowed.includes(path)) return callbackUrl;
}
