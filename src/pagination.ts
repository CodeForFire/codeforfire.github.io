import { defineRouteMiddleware } from '@astrojs/starlight/route-data'

/**
 * Starlight takes the previous and next page from the sidebar, links to GitHub
 * included. Keep only pages of this site.
 */
export const onRequest = defineRouteMiddleware(({ locals }) => {
  const { pagination } = locals.starlightRoute
  const onThisSite = (link: typeof pagination.prev) => (link?.href.startsWith('/') ? link : undefined)
  pagination.prev = onThisSite(pagination.prev)
  pagination.next = onThisSite(pagination.next)
})
