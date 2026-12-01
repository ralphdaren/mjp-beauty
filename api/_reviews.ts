// Judge.me returns reviewer emails, phone numbers, IP addresses and unpublished
// reviews. Everything sent to the browser goes through here: listed fields only.
// Also used by the dev stand-in in vite.config.ts.

export type PublicReview = {
  id: number
  title: string
  body: string
  rating: number
  created_at: string
  reviewer: { name: string }
  product_handle: string
  published: true
  hidden: false
}

type UpstreamReview = {
  id: number
  title?: string | null
  body?: string | null
  rating: number
  created_at: string
  reviewer?: { name?: string | null } | null
  product_handle: string
  published: boolean
  hidden: boolean
}

// Judge.me can fall back to the reviewer's email as their display name
function publicName(name: string | null | undefined): string {
  const trimmed = name?.trim() ?? ''
  return !trimmed || /\S+@\S+\.\S+/.test(trimmed) ? 'Anonymous' : trimmed
}

export function toPublicReviews(data: unknown): PublicReview[] {
  const reviews = (data as { reviews?: UpstreamReview[] } | null)?.reviews
  if (!Array.isArray(reviews)) return []
  return reviews
    .filter((r) => r.body && r.published === true && r.hidden === false)
    .map((r) => ({
      id: r.id,
      title: r.title ?? '',
      body: r.body ?? '',
      rating: r.rating,
      created_at: r.created_at,
      reviewer: { name: publicName(r.reviewer?.name) },
      product_handle: r.product_handle,
      // Constant after the filter; the client still checks both
      published: true,
      hidden: false,
    }))
}
