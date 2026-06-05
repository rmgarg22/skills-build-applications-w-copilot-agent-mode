import { useEffect, useState } from 'react'
import { fetchResource, getResourceUrl, isApiConfigured } from '../api'
import { formatValue } from '../format'

function PaginationMeta({ meta }) {
  if (!meta || !Object.keys(meta).length) {
    return null
  }

  const page = meta.page ?? meta.currentPage
  const totalPages = meta.totalPages ?? meta.pages
  const totalItems = meta.total ?? meta.totalItems ?? meta.count

  if (!page && !totalPages && !totalItems) {
    return null
  }

  return (
    <p className="resource-meta">
      {page && totalPages ? `Page ${page} of ${totalPages}` : null}
      {page && totalPages && totalItems ? ' | ' : null}
      {totalItems ? `${totalItems} total` : null}
    </p>
  )
}

export default function ResourcePage({
  title,
  resourceName,
  endpointPattern,
  columns,
  emptyMessage,
}) {
  const [items, setItems] = useState([])
  const [meta, setMeta] = useState(null)
  const [status, setStatus] = useState(isApiConfigured ? 'loading' : 'unconfigured')
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    if (!isApiConfigured) {
      return undefined
    }

    fetchResource(resourceName)
      .then(({ items: fetchedItems, meta: paginationMeta }) => {
        if (!isMounted) {
          return
        }

        setItems(fetchedItems)
        setMeta(paginationMeta)
        setStatus('ready')
      })
      .catch((fetchError) => {
        if (!isMounted) {
          return
        }

        setError(fetchError.message)
        setStatus('error')
      })

    return () => {
      isMounted = false
    }
  }, [resourceName])

  return (
    <section className="resource-section" data-endpoint-pattern={endpointPattern}>
      <div className="resource-header">
        <div>
          <h1>{title}</h1>
          <p>{getResourceUrl(resourceName) || 'Configure VITE_CODESPACE_NAME to load this resource.'}</p>
        </div>
        <span className="resource-count">{items.length}</span>
      </div>

      {status === 'unconfigured' ? (
        <div className="alert alert-warning" role="alert">
          Define VITE_CODESPACE_NAME in .env.local to connect to the Octofit API.
        </div>
      ) : null}

      {status === 'loading' ? (
        <div className="resource-state">Loading {title.toLowerCase()}...</div>
      ) : null}

      {status === 'error' ? (
        <div className="alert alert-danger" role="alert">
          Unable to load {title.toLowerCase()}: {error}
        </div>
      ) : null}

      {status === 'ready' ? (
        <>
          <PaginationMeta meta={meta} />
          {items.length ? (
            <div className="table-responsive resource-table-wrap">
              <table className="table table-hover align-middle resource-table">
                <thead>
                  <tr>
                    {columns.map((column) => (
                      <th key={column.key} scope="col">
                        {column.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item._id || item.id || JSON.stringify(item)}>
                      {columns.map((column) => (
                        <td key={column.key}>
                          {column.format
                            ? column.format(item[column.key], item)
                            : formatValue(item[column.key])}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="resource-state">{emptyMessage}</div>
          )}
        </>
      ) : null}
    </section>
  )
}
