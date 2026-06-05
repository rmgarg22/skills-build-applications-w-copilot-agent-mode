import { formatDate } from '../format'
import ResourcePage from './ResourcePage'

const columns = [
  { key: 'kind', label: 'Activity' },
  { key: 'durationMinutes', label: 'Minutes' },
  { key: 'caloriesBurned', label: 'Calories' },
  { key: 'completedAt', label: 'Completed', format: formatDate },
]

export default function Activities() {
  return (
    <ResourcePage
      title="Activities"
      resourceName="activities"
      endpointPattern="-8000.app.github.dev/api/activities"
      columns={columns}
      emptyMessage="No activities have been logged yet."
    />
  )
}
