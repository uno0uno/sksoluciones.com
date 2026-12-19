import MarkdownIt from 'markdown-it'

export type BlogPostMeta = {
  title: string
  date: string
  description: string
  slug: string
  cover?: string
  thumbnail?: string
  coverAlt?: string
  tags?: string
  author?: string
  updated?: string
}

export type BlogPost = BlogPostMeta & {
  bodyHtml: string
}

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
})

const rawModules = import.meta.glob('../content/blog/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

function parseFrontmatter(raw: string): { meta: BlogPostMeta; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) {
    throw new Error('Blog post missing frontmatter')
  }

  const meta: Record<string, string> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':')
    if (idx === -1) continue
    const key = line.slice(0, idx).trim()
    let value = line.slice(idx + 1).trim()
    // strip surrounding quotes like "foo" or 'foo' — fixes frontmatter with quotes causing slug 404
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1)
    }
    meta[key] = value
  }

  const title = meta.title || ''
  const date = meta.date || ''
  const description = meta.description || ''
  const slug = meta.slug || ''
  const updated = /^\d{4}-\d{2}-\d{2}$/.test(meta.updated || '') ? meta.updated : ''

  if (!title || !date || !description || !slug) {
    throw new Error(`Blog post incomplete frontmatter: ${slug || 'unknown'}`)
  }

  return {
    meta: {
      title,
      date,
      description,
      slug,
      ...(updated ? { updated } : {}),
      ...(meta.cover ? { cover: meta.cover } : {}),
      ...(meta.thumbnail ? { thumbnail: meta.thumbnail } : {}),
      ...(meta.coverAlt ? { coverAlt: meta.coverAlt } : {}),
      ...(meta.tags ? { tags: meta.tags } : {}),
      ...(meta.author ? { author: meta.author } : {}),
    },
    body: match[2].trim(),
  }
}

function loadPosts(): BlogPost[] {
  return Object.values(rawModules)
    .map((raw) => {
      const { meta, body } = parseFrontmatter(raw)
      const cleanBody = body
        .replace(/<!--\s*type:\s*[^>]+-->/g, '')
        .replace(/<!--\s*END ARTICLE[\s\S]*$/g, '')
        .trim()
      return {
        ...meta,
        bodyHtml: md.render(cleanBody),
      }
    })
    .sort((a, b) => b.date.localeCompare(a.date))
}

const postsCache = loadPosts()

export function listBlogPosts(): BlogPost[] {
  return postsCache
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  return postsCache.find((post) => post.slug === slug) || null
}

export function formatBlogDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  return new Intl.DateTimeFormat('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(y, m - 1, d))
}

/** Prefer cover, then thumbnail — for cards/heroes. */
export function blogPostImage(post: BlogPostMeta): string | undefined {
  return post.cover || post.thumbnail || undefined
}
