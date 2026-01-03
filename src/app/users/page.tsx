'use client'

import React, { useEffect, useState, useCallback, useMemo } from 'react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { Navbar } from '@/components/Navbar'
import { Sidebar } from '@/components/Sidebar'
import { useUsersStore } from '@/store/usersStore'
import {
  Typography,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Pagination,
  Box,
  CircularProgress,
  Alert,
  Card,
  CardContent,
  Grid,
  Toolbar,
} from '@mui/material'
import { useRouter } from 'next/navigation'
import SearchIcon from '@mui/icons-material/Search'

const UserCard = React.memo(({ user, onClick }: { user: any; onClick: () => void }) => (
  <Card
    sx={{ cursor: 'pointer', '&:hover': { boxShadow: 6 } }}
    onClick={onClick}
  >
    <CardContent>
      <Typography variant="h6" component="div">
        {user.firstName} {user.lastName}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {user.email}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {user.phone}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {user.gender} • {user.company?.name || 'N/A'}
      </Typography>
    </CardContent>
  </Card>
))

UserCard.displayName = 'UserCard'

const UserRow = React.memo(({ user, onClick }: { user: any; onClick: () => void }) => (
  <TableRow
    hover
    sx={{ cursor: 'pointer' }}
    onClick={onClick}
  >
    <TableCell>{user.firstName} {user.lastName}</TableCell>
    <TableCell>{user.email}</TableCell>
    <TableCell>{user.gender}</TableCell>
    <TableCell>{user.phone}</TableCell>
    <TableCell>{user.company?.name || 'N/A'}</TableCell>
  </TableRow>
))

UserRow.displayName = 'UserRow'

function UsersContent() {
  const router = useRouter()
  const { users, total, loading, error, fetchUsers, searchUsers } = useUsersStore()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [page, setPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const [isMobile, setIsMobile] = useState(false)

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  const limit = 10

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 600)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (!searchQuery) {
      fetchUsers(limit, (page - 1) * limit)
    }
  }, [page, fetchUsers, searchQuery])

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery) {
        searchUsers(searchQuery)
      } else {
        fetchUsers(limit, 0)
        setPage(1)
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [searchQuery, searchUsers, fetchUsers])

  const handleUserClick = useCallback((userId: number) => {
    router.push(`/users/${userId}`)
  }, [router])

  const totalPages = useMemo(() => Math.ceil(total / limit), [total, limit])

  return (
    <Box sx={{ display: 'flex' }}>
      <Navbar onMenuClick={handleDrawerToggle} />
      <Sidebar open={mobileOpen} onClose={handleDrawerToggle} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { md: `calc(100% - 260px)` },
          minHeight: '100vh',
          bgcolor: 'background.default',
        }}
      >
        <Toolbar />
        <Typography variant="h4" component="h1" gutterBottom>
          Users
        </Typography>

        <Box sx={{ mb: 3 }}>
          <TextField
            fullWidth
            placeholder="Search users..."
            variant="outlined"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
            }}
            sx={{ mb: 2 }}
          />
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            {isMobile ? (
              <Grid container spacing={2}>
                {users.map((user) => (
                  <Grid item xs={12} key={user.id}>
                    <UserCard
                      user={user}
                      onClick={() => handleUserClick(user.id)}
                    />
                  </Grid>
                ))}
              </Grid>
            ) : (
              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Name</TableCell>
                      <TableCell>Email</TableCell>
                      <TableCell>Gender</TableCell>
                      <TableCell>Phone</TableCell>
                      <TableCell>Company</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {users.map((user) => (
                      <UserRow
                        key={user.id}
                        user={user}
                        onClick={() => handleUserClick(user.id)}
                      />
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}

            {!searchQuery && totalPages > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={(_, value) => setPage(value)}
                  color="primary"
                />
              </Box>
            )}
          </>
        )}
      </Box>
    </Box>
  )
}

export default function UsersPage() {
  return (
    <ProtectedRoute>
      <UsersContent />
    </ProtectedRoute>
  )
}

