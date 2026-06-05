const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim()

export const isApiConfigured = Boolean(codespaceName)

export const apiBaseUrl = isApiConfigured
  ? `https://${codespaceName}-8000.app.github.dev/api`
  : ''

export function getResourceUrl(resourceName) {
  if (!isApiConfigured) {
    return ''
  }

  return `${apiBaseUrl}/${resourceName}/`
}

export function normalizeCollection(payload) {
  if (Array.isArray(payload)) {
    return {
      items: payload,
      meta: null,
    }
  }

  const collectionKeys = ['items', 'data', 'results', 'docs', 'records', 'content']
  const collectionKey = collectionKeys.find((key) => Array.isArray(payload?.[key]))

  if (collectionKey) {
    return {
      items: payload[collectionKey],
      meta: Object.fromEntries(
        Object.entries(payload).filter(([key]) => key !== collectionKey),
      ),
    }
  }

  return {
    items: [],
    meta: payload && typeof payload === 'object' ? payload : null,
  }
}

export async function fetchResource(resourceName) {
  if (!isApiConfigured) {
    throw new Error('VITE_CODESPACE_NAME is not defined.')
  }

  const response = await fetch(getResourceUrl(resourceName))

  if (!response.ok) {
    throw new Error(`Request failed with ${response.status}`)
  }

  return normalizeCollection(await response.json())
}
