import assert from 'node:assert/strict';

const { origin } = new URL(process.argv[2] || 'http://localhost:3000');

async function request(path, status = 200) {
  const response = await fetch(origin + path, { redirect: 'manual', signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, status, path + ' returned ' + response.status);
  return response;
}

async function checkRedirect(path) {
  const response = await request(path, 307);
  const redirect = new URL(response.headers.get('location'), origin);
  assert.equal(redirect.origin, origin, path + ' redirected off-site');
  assert.equal(redirect.pathname, path.startsWith('/admin/') ? '/admin/login' : '/login');
  assert.equal(redirect.searchParams.get('callbackUrl'), path);
}

await Promise.all(['/', '/faqs', '/login', '/register', '/admin/login'].map(async path => {
  const response = await request(path);
  assert.match(await response.text(), /Yaksha/);
}));
console.log('Public pages loaded.');

await Promise.all([
  '/dashboard', '/raise-query', '/suggest-faq', '/query-status?id=1234567890abcdef12345678',
  '/admin/dashboard', '/admin/faqs', '/admin/queries', '/admin/users', '/admin/suggestions',
].map(checkRedirect));
console.log('Protected routes preserved their origin, login page and destination.');

const providers = await (await request('/api/auth/providers')).json();
for (const url of [providers.credentials.signinUrl, providers.credentials.callbackUrl]) {
  assert.equal(new URL(url).origin, origin);
}
assert.equal(await (await request('/api/auth/session')).json(), null);
await Promise.all(['/api/queries', '/api/faq-suggestions', '/api/admin/stats', '/api/users'].map(path => request(path, 401)));
console.log('Auth URLs and anonymous API access checks passed.');

const faqs = await (await request('/api/faqs')).json();
assert.ok(Array.isArray(faqs) && faqs.length, 'Expected published FAQs');
console.log(faqs.length, 'FAQs available at', origin);
