import { createFileRoute, redirect } from '@tanstack/react-router'
import { authStateFn } from '../lib/auth'

export const Route = createFileRoute('/')({ 
  beforeLoad: async () => await authStateFn(),
  component: App 
})

function App() {
  return (
    <></>
  )
}
