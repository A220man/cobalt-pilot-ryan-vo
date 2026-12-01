import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { AuthProvider, useAuth } from '../context/AuthContext'
import { api, setAuthToken, getAuthToken } from '../api/client'

function Probe() {
  const { user, isAuthenticated } = useAuth()
  return <div>{isAuthenticated ? `user:${user?.id}` : 'anonymous'}</div>
}

describe('AuthContext token lifecycle', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    setAuthToken(null)
  })

  it('keeps the access token after restoring the current user', async () => {
    const token = 'restored-access-token'
    setAuthToken(token)
    vi.spyOn(api, 'getMe').mockResolvedValue({
      id: 'user-1',
      email: 'user@example.com',
      username: 'user',
      full_name: 'User',
      roles: ['viewer'],
      is_active: true,
      is_superuser: false,
    })

    render(<AuthProvider><Probe /></AuthProvider>)

    await waitFor(() => expect(screen.getByText('user:user-1')).toBeInTheDocument())
    expect(getAuthToken()).toBe(token)
  })
})
