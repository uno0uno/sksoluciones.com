export type SkPublicConfig = {
  baseUrl?: string
  nameSite?: string
}

const WARO_LABS_PATTERN = /waro\s*labs|warolabs/i
const SK_FALLBACK_URL = 'https://sksoluciones.com'
const SK_FALLBACK_NAME = 'SK Soluciones'

/** Descarta valores heredados de Waro Labs que sigan en .env. */
export function isSkSafeValue(value?: string): value is string {
  return Boolean(value && value.trim() && !WARO_LABS_PATTERN.test(value))
}

export function getSkSiteUrl(config: SkPublicConfig = {}): string {
  const configured = isSkSafeValue(config.baseUrl) ? config.baseUrl.trim() : ''
  return (configured || SK_FALLBACK_URL).replace(/\/$/, '')
}

export function getSkOrganization(config: SkPublicConfig = {}) {
  const siteUrl = getSkSiteUrl(config)
  const name = (isSkSafeValue(config.nameSite) && config.nameSite.trim()) || SK_FALLBACK_NAME

  const organization: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name,
    url: siteUrl,
    description: 'Soluciones legales en fraude bancario, sucesiones y derecho civil en Bogotá, Colombia.',
    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}/images/logo-sk.svg`,
    },
  }

  return organization
}

export function getSkGlobalGraph(config: SkPublicConfig = {}) {
  const siteUrl = getSkSiteUrl(config)
  const organization = getSkOrganization(config)

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: organization.name,
        url: siteUrl,
        inLanguage: 'es-CO',
        publisher: { '@id': organization['@id'] },
      },
    ],
  }
}
