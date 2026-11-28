const publicPagePattern = /^\/(?:$|about|contact|fleet(?:\/[^/]+)?|kvkk-aydinlatma-metni|projects(?:\/[^/]+)?|services(?:\/[^/]+)?)$/

export function buildPublicPageCacheKey(urlValue: string, deploymentId: string) {
  const url = new URL(urlValue)
  url.searchParams.set('__zgrup_cache', deploymentId)
  return url.toString()
}

export function shouldCachePublicPageRequest(urlValue: string, method: string, headers: Headers) {
  if (method !== 'GET') return false

  const url = new URL(urlValue)

  if (url.search) return false
  if (!publicPagePattern.test(url.pathname)) return false
  if (headers.has('cookie')) return false
  if (headers.has('rsc') || headers.has('next-router-prefetch') || headers.has('next-router-state-tree')) return false

  return headers.get('accept')?.includes('text/html') ?? false
}
