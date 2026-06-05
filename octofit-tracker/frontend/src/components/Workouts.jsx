import ResourcePage from './ResourcePage'

const columns = [
  { key: 'title', label: 'Workout' },
  { key: 'difficulty', label: 'Difficulty' },
  { key: 'suggestionReason', label: 'Suggestion' },
]

export default function Workouts() {
  return (
    <ResourcePage
      title="Workouts"
      resourceName="workouts"
      endpointPattern="-8000.app.github.dev/api/workouts"
      columns={columns}
      emptyMessage="No workout suggestions are available."
    />
  )
}
