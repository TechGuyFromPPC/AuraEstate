'use client' // Necessary for handling form state

import { signup } from './actions'
import { useState } from 'react'

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null)

  // Wrapper function to handle the return value
  async function handleAction(formData: FormData) {
    const result = await signup(formData)
    if (result?.error) {
      setError(result.error)
    }
  }

  return (
    <form action={handleAction}>
      <input name="email" type="email" required />
      <input name="password" type="password" required />
      <button type="submit">Sign Up</button>
      
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  )
}