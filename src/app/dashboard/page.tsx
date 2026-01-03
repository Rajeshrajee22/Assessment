'use client'

import { useEffect, useState } from 'react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { Navbar } from '@/components/Navbar'
import { Sidebar } from '@/components/Sidebar'
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Paper,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider,
  Chip,
  CircularProgress,
  alpha,
  Toolbar,
} from '@mui/material'
import { useRouter } from 'next/navigation'
import PeopleIcon from '@mui/icons-material/People'
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import CategoryIcon from '@mui/icons-material/Category'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import PersonIcon from '@mui/icons-material/Person'
import { useSession } from 'next-auth/react'

interface StatsData {
  totalUsers: number
  totalProducts: number
  totalCategories: number
}

function DashboardContent() {
  const router = useRouter()
  const { data: session } = useSession()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [stats, setStats] = useState<StatsData>({
    totalUsers: 0,
    totalProducts: 0,
    totalCategories: 0,
  })
  const [recentUsers, setRecentUsers] = useState<any[]>([])
  const [recentProducts, setRecentProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true)
        const [usersRes, productsRes, categoriesRes] = await Promise.all([
          fetch('https://dummyjson.com/users?limit=0'),
          fetch('https://dummyjson.com/products?limit=0'),
          fetch('https://dummyjson.com/products/categories'),
        ])

        const usersData = await usersRes.json()
        const productsData = await productsRes.json()
        const categoriesData = await categoriesRes.json()

        setStats({
          totalUsers: usersData.total || 0,
          totalProducts: productsData.total || 0,
          totalCategories: Array.isArray(categoriesData) ? categoriesData.length : 0,
        })

        const [recentUsersRes, recentProductsRes] = await Promise.all([
          fetch('https://dummyjson.com/users?limit=5'),
          fetch('https://dummyjson.com/products?limit=5'),
        ])

        const recentUsersData = await recentUsersRes.json()
        const recentProductsData = await recentProductsRes.json()

        setRecentUsers(recentUsersData.users || [])
        setRecentProducts(recentProductsData.products || [])
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  const StatCard = ({
    title,
    value,
    icon,
    color,
    onClick,
  }: {
    title: string
    value: number | string
    icon: React.ReactNode
    color: string
    onClick?: () => void
  }) => (
    <Card
      sx={{
        height: '100%',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.3s ease',
        '&:hover': onClick
          ? {
              transform: 'translateY(-4px)',
              boxShadow: 6,
            }
          : {},
        background: `linear-gradient(135deg, ${alpha(color, 0.1)} 0%, ${alpha(color, 0.05)} 100%)`,
        border: `1px solid ${alpha(color, 0.2)}`,
      }}
      onClick={onClick}
    >
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {title}
            </Typography>
            <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', color: color }}>
              {loading ? (
                <CircularProgress size={24} sx={{ color }} />
              ) : (
                value.toLocaleString()
              )}
            </Typography>
          </Box>
          <Avatar
            sx={{
              bgcolor: alpha(color, 0.2),
              width: 56,
              height: 56,
              color: color,
            }}
          >
            {icon}
          </Avatar>
        </Box>
      </CardContent>
    </Card>
  )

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
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
            Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Welcome back, {session?.user?.name || 'Admin'}! Here's what's happening today.
          </Typography>
        </Box>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Total Users"
              value={stats.totalUsers}
              icon={<PeopleIcon />}
              color="#1976d2"
              onClick={() => router.push('/users')}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Total Products"
              value={stats.totalProducts}
              icon={<ShoppingBagIcon />}
              color="#2e7d32"
              onClick={() => router.push('/products')}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Categories"
              value={stats.totalCategories}
              icon={<CategoryIcon />}
              color="#ed6c02"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Growth Rate"
              value="+12%"
              icon={<TrendingUpIcon />}
              color="#9c27b0"
            />
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Quick Actions
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    startIcon={<PeopleIcon />}
                    onClick={() => router.push('/users')}
                    sx={{ py: 1.5 }}
                  >
                    Manage Users
                  </Button>
                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    startIcon={<ShoppingBagIcon />}
                    onClick={() => router.push('/products')}
                    sx={{ py: 1.5 }}
                  >
                    Manage Products
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 2,
                  }}
                >
                  <Typography variant="h6" component="h2" sx={{ fontWeight: 'bold' }}>
                    Recent Users
                  </Typography>
                  <Button
                    size="small"
                    endIcon={<ArrowForwardIcon />}
                    onClick={() => router.push('/users')}
                  >
                    View All
                  </Button>
                </Box>
                <Divider sx={{ mb: 2 }} />
                {loading ? (
                  <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                    <CircularProgress />
                  </Box>
                ) : (
                  <List>
                    {recentUsers.slice(0, 5).map((user, index) => (
                      <Box key={user.id}>
                        <ListItem
                          sx={{
                            cursor: 'pointer',
                            '&:hover': { bgcolor: 'action.hover' },
                            borderRadius: 1,
                          }}
                          onClick={() => router.push(`/users/${user.id}`)}
                        >
                          <ListItemAvatar>
                            <Avatar sx={{ bgcolor: 'primary.main' }}>
                              <PersonIcon />
                            </Avatar>
                          </ListItemAvatar>
                          <ListItemText
                            primary={`${user.firstName} ${user.lastName}`}
                            secondary={user.email}
                          />
                        </ListItem>
                        {index < recentUsers.length - 1 && <Divider variant="inset" component="li" />}
                      </Box>
                    ))}
                  </List>
                )}
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 2,
                  }}
                >
                  <Typography variant="h6" component="h2" sx={{ fontWeight: 'bold' }}>
                    Recent Products
                  </Typography>
                  <Button
                    size="small"
                    endIcon={<ArrowForwardIcon />}
                    onClick={() => router.push('/products')}
                  >
                    View All
                  </Button>
                </Box>
                <Divider sx={{ mb: 2 }} />
                {loading ? (
                  <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                    <CircularProgress />
                  </Box>
                ) : (
                  <List>
                    {recentProducts.slice(0, 5).map((product, index) => (
                      <Box key={product.id}>
                        <ListItem
                          sx={{
                            cursor: 'pointer',
                            '&:hover': { bgcolor: 'action.hover' },
                            borderRadius: 1,
                          }}
                          onClick={() => router.push(`/products/${product.id}`)}
                        >
                          <ListItemAvatar>
                            <Avatar
                              variant="rounded"
                              src={product.images?.[0]}
                              sx={{ width: 56, height: 56 }}
                            >
                              <ShoppingBagIcon />
                            </Avatar>
                          </ListItemAvatar>
                          <ListItemText
                            primary={product.title}
                            secondary={
                              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mt: 0.5 }}>
                                <Chip
                                  label={product.category}
                                  size="small"
                                  variant="outlined"
                                  sx={{ height: 20, fontSize: '0.7rem' }}
                                />
                                <Typography variant="caption" color="primary" sx={{ fontWeight: 'bold' }}>
                                  ${product.price}
                                </Typography>
                              </Box>
                            }
                          />
                        </ListItem>
                        {index < recentProducts.length - 1 && <Divider variant="inset" component="li" />}
                      </Box>
                    ))}
                  </List>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} md={6}>
            <Paper
              sx={{
                p: 3,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                height: '100%',
              }}
            >
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                Users Overview
              </Typography>
              <Typography variant="body2" sx={{ mb: 2, opacity: 0.9 }}>
                Manage and monitor all user accounts. Search, filter, and view detailed user
                information.
              </Typography>
              <Button
                variant="contained"
                sx={{
                  bgcolor: 'white',
                  color: 'primary.main',
                  '&:hover': { bgcolor: 'grey.100' },
                }}
                onClick={() => router.push('/users')}
              >
                View Users
              </Button>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper
              sx={{
                p: 3,
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                color: 'white',
                height: '100%',
              }}
            >
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                Products Overview
              </Typography>
              <Typography variant="body2" sx={{ mb: 2, opacity: 0.9 }}>
                Browse products, search by name, filter by category, and manage your product
                catalog.
              </Typography>
              <Button
                variant="contained"
                sx={{
                  bgcolor: 'white',
                  color: 'primary.main',
                  '&:hover': { bgcolor: 'grey.100' },
                }}
                onClick={() => router.push('/products')}
              >
                View Products
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Box>
  )
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  )
}

