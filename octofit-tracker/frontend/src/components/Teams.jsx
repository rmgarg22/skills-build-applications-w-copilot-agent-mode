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
      columns={columns}
      emptyMessage="No teams have been created yet."
    />
  )
}
