'use client'

import React, { useEffect, useState, useMemo } from 'react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { Navbar } from '@/components/Navbar'
import { Sidebar } from '@/components/Sidebar'
import {
  Typography,
  Paper,
  Box,
  CircularProgress,
  Alert,
  Button,
  Grid,
  Divider,
  Rating,
  Chip,
  ImageList,
  ImageListItem,
  Toolbar,
} from '@mui/material'
import { useRouter, useParams } from 'next/navigation'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'

const ImageCarousel = React.memo(({ images }: { images: string[] }) => {
  const [selectedImage, setSelectedImage] = useState(images[0] || '')

  return (
    <Box>
      <Box
        component="img"
        src={selectedImage}
        alt="Product"
        sx={{
          width: '100%',
          maxHeight: 500,
          objectFit: 'contain',
          mb: 2,
          border: 1,
          borderColor: 'divider',
          borderRadius: 1,
        }}
      />
      {images.length > 1 && (
        <ImageList cols={4} rowHeight={100} sx={{ mt: 2 }}>
          {images.map((img, idx) => (
            <ImageListItem
              key={idx}
              sx={{
                cursor: 'pointer',
                border: selectedImage === img ? 2 : 1,
                borderColor: selectedImage === img ? 'primary.main' : 'divider',
                borderRadius: 1,
                overflow: 'hidden',
              }}
              onClick={() => setSelectedImage(img)}
            >
              <img
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </ImageListItem>
          ))}
        </ImageList>
      )}
    </Box>
  )
})

ImageCarousel.displayName = 'ImageCarousel'

function ProductDetailContent() {
  const router = useRouter()
  const params = useParams()
  const productId = params?.id as string
  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProduct = async () => {
      if (!productId) return

      setLoading(true)
      setError(null)
      try {
        const response = await fetch(`https://dummyjson.com/products/${productId}`)
        if (!response.ok) throw new Error('Failed to fetch product')
        const data = await response.json()
        setProduct(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [productId])

  const discountPercentage = useMemo(() => {
    if (!product?.discountPercentage) return 0
    return product.discountPercentage
  }, [product])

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
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => router.push('/products')}
          sx={{ mb: 3 }}
        >
          Back to Products
        </Button>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error">{error}</Alert>
        ) : product ? (
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <ImageCarousel images={product.images || []} />
            </Grid>

            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 4 }}>
                <Typography variant="h4" component="h1" gutterBottom>
                  {product.title}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Rating value={product.rating} readOnly />
                  <Typography variant="body2" color="text.secondary">
                    ({product.rating})
                  </Typography>
                </Box>

                <Box sx={{ mb: 2 }}>
                  <Chip label={product.category} color="primary" sx={{ mr: 1 }} />
                  {product.brand && <Chip label={product.brand} variant="outlined" />}
                </Box>

                <Divider sx={{ my: 3 }} />

                <Box sx={{ mb: 3 }}>
                  <Typography variant="h3" color="primary" gutterBottom>
                    ${product.price}
                  </Typography>
                  {discountPercentage > 0 && (
                    <Typography variant="body2" color="text.secondary">
                      {discountPercentage}% off
                    </Typography>
                  )}
                </Box>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" gutterBottom>
                  Description
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph>
                  {product.description}
                </Typography>

                <Divider sx={{ my: 3 }} />

                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Stock
                    </Typography>
                    <Typography variant="body1">
                      {product.stock !== undefined ? product.stock : 'N/A'}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Brand
                    </Typography>
                    <Typography variant="body1">{product.brand || 'N/A'}</Typography>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>
          </Grid>
        ) : null}
      </Box>
    </Box>
  )
}

export default function ProductDetailPage() {
  return (
    <ProtectedRoute>
      <ProductDetailContent />
    </ProtectedRoute>
  )
}

