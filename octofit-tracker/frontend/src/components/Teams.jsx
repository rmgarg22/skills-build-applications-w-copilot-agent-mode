import ResourcePage from './ResourcePage'

const columns = [
  { key: 'name', label: 'Team' },
  { key: 'ownerId', label: 'Owner' },
  { key: 'memberIds', label: 'Members' },
]

export default function Teams() {
  return (
    <ResourcePage
      title="Teams"
      resourceName="teams"
      endpointPattern="-8000.app.github.dev/api/teams"
      columns={columns}
      emptyMessage="No teams have been created yet."
    />
  )
}
