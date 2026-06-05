import ResourcePage from './ResourcePage'

const columns = [
  { key: 'displayName', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'profileBio', label: 'Bio' },
]

export default function Users() {
  return (
    <ResourcePage
      title="Users"
      resourceName="users"
      endpointPattern="-8000.app.github.dev/api/users"
      columns={columns}
      emptyMessage="No user profiles are available."
    />
  )
}
