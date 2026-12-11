import { useState, useEffect } from 'react'

import productService from './services/productService.ts'

import Navbar from './components/Navbar.tsx'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'

function App() {

  const [products, setProducts] = useState([])

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:3001/products')
        const data = await response.json()
        setProducts(data)
      } catch (error) {
        console.error('Error fetching products:', error)
      }
    }

    fetchProducts()
  }, [])

  return (
    <div>
      <Navbar />
      <Container maxWidth="sm" sx={{ mt: 2 }}>
        <Typography variant="h4" component="h1" gutterBottom>
        Products
        </Typography>
        <Card variant="outlined" sx={{ p: 2, mb: 2, maxWidth: 250 }}>
          <Typography variant="h6" component="h2">
            Product 1
          </Typography>
          <Typography variant="body2" color="text.secondary">
            This is a description of Product 1.
          </Typography>
        </Card>
      </Container>
    </div>
  )
}

export default App
