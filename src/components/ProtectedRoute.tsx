'use client'

import { useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { CircularProgress, Box } from '@mui/material'
import { useAuthStore } from '@/store/authStore'

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession()
  const router = useRouter()
  const { isAuthenticated } = useAuthStore()

  useEffect(() => {
    if (status === 'unauthenticated' && !isAuthenticated) {
      router.push('/login')
    }
  }, [status, isAuthenticated, router])

  if (status === 'loading') {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
        }}
      >
        <CircularProgress />
      </Box>
    )
  }

  if (status === 'unauthenticated' || !isAuthenticated) {
    return null
  }

  return <>{children}</>
}

