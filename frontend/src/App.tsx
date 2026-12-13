import { useState, useEffect } from 'react'
import {
  Routes, Route, useMatch
} from 'react-router'

import productService from './services/productService.ts'

import Navbar from './components/Navbar.tsx'
import LandingPage from './components/LandingPage.tsx'
import ProductList from './components/ProductsPage.tsx'
import ProductDetails from './components/ProductDetails.tsx'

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

  const productMatch = useMatch('/products/:id')
  const product = productMatch ? products.find(p => p.id === productMatch.params.id) : null

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/products" element={products && <ProductList products={products} />} />
        <Route path="/products/:id" element={
          <ProductDetails
            product={product}
          />
        } />
      </Routes>
    </div>
  )
}

export default App
