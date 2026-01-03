'use client'

import React, { useEffect, useState, useCallback, useMemo } from 'react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { Navbar } from '@/components/Navbar'
import { Sidebar } from '@/components/Sidebar'
import { useProductsStore } from '@/store/productsStore'
import {
  Typography,
  TextField,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  Pagination,
  Box,
  CircularProgress,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Rating,
  Toolbar,
} from '@mui/material'
import { useRouter } from 'next/navigation'
import SearchIcon from '@mui/icons-material/Search'

const ProductCard = React.memo(({ product, onClick }: { product: any; onClick: () => void }) => (
  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
    <CardMedia
      component="img"
      height="200"
      image={product.images[0] || '/placeholder.png'}
      alt={product.title}
      sx={{ objectFit: 'contain', p: 1 }}
    />
    <CardContent sx={{ flexGrow: 1 }}>
      <Typography variant="h6" component="h2" gutterBottom noWrap>
        {product.title}
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        {product.category}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        <Rating value={product.rating} readOnly size="small" />
        <Typography variant="body2" sx={{ ml: 1 }}>
          {product.rating}
        </Typography>
      </Box>
      <Typography variant="h6" color="primary">
        ${product.price}
      </Typography>
    </CardContent>
    <CardActions>
      <Button size="small" variant="contained" fullWidth onClick={onClick}>
        View Details
      </Button>
    </CardActions>
  </Card>
))

ProductCard.displayName = 'ProductCard'

function ProductsContent() {
  const router = useRouter()
  const {
    products,
    total,
    loading,
    error,
    categories,
    fetchProducts,
    searchProducts,
    filterByCategory,
    fetchCategories,
  } = useProductsStore()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [page, setPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  const limit = 10

  useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  useEffect(() => {
    if (!searchQuery && !selectedCategory) {
      fetchProducts(limit, (page - 1) * limit)
    }
  }, [page, fetchProducts, searchQuery, selectedCategory])

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery) {
        searchProducts(searchQuery)
        setSelectedCategory('')
      } else if (!selectedCategory) {
        fetchProducts(limit, 0)
        setPage(1)
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [searchQuery, searchProducts, fetchProducts, selectedCategory])

  const handleCategoryChange = useCallback(
    (category: string) => {
      setSelectedCategory(category)
      setSearchQuery('')
      setPage(1)
      if (category) {
        filterByCategory(category)
      } else {
        fetchProducts(limit, 0)
      }
    },
    [filterByCategory, fetchProducts]
  )

  const handleProductClick = useCallback(
    (productId: number) => {
      router.push(`/products/${productId}`)
    },
    [router]
  )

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
          Products
        </Typography>

        <Box sx={{ mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <TextField
            placeholder="Search products..."
            variant="outlined"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
            }}
            sx={{ flexGrow: 1, minWidth: 200 }}
          />
          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel>Category</InputLabel>
            <Select
              value={selectedCategory}
              label="Category"
              onChange={(e) => handleCategoryChange(e.target.value)}
            >
              <MenuItem value="">All Categories</MenuItem>
              {categories.map((category) => (
                <MenuItem key={category} value={category}>
                  {category}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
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
            <Grid container spacing={3}>
              {products.map((product) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                  <ProductCard
                    product={product}
                    onClick={() => handleProductClick(product.id)}
                  />
                </Grid>
              ))}
            </Grid>

            {totalPages > 1 && !searchQuery && !selectedCategory && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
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

export default function ProductsPage() {
  return (
    <ProtectedRoute>
      <ProductsContent />
    </ProtectedRoute>
  )
}

