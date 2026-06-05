import ResourcePage from './ResourcePage'

const columns = [
  { key: 'rank', label: 'Rank' },
  { key: 'userId', label: 'User' },
  { key: 'points', label: 'Points' },
]

export default function Leaderboard() {
  return (
    <ResourcePage
      title="Leaderboard"
      resourceName="leaderboard"
      endpointPattern="-8000.app.github.dev/api/leaderboard"
      columns={columns}
      emptyMessage="The leaderboard is waiting for competitors."
    />
  )
}
