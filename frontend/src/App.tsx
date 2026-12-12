import { useState, useEffect } from 'react'

import productService from './services/productService.ts'

import Navbar from './components/Navbar.tsx'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import ProductCard from './components/ProductCard.tsx'
import { Grid } from '@mui/material'

interface ProductType {
  id: string
  title: string
  shortDescription: string
}

function App() {
  const [products, setProducts] = useState<ProductType[]>([])

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const productData = await productService.getAll()
        setProducts(productData)
      } catch (error) {
        console.error('Error fetching products:', error)
      }
    }

    fetchProducts()
  }, [])

  return (
    <div>
      <Navbar />
      <Container maxWidth="md" sx={{ mt: 2 }}>
        <Typography variant="h4" component="h1" gutterBottom>
        Products
        </Typography>
        <Grid container spacing={1}>
          { products.map(product =>
            <ProductCard title={product.title} shortDescription={product.shortDescription} key={product.id} />
          )}
        </Grid>
      </Container>
    </div>
  )
}

export default App
