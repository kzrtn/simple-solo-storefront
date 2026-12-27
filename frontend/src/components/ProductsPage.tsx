import { Container, Grid, Typography } from "@mui/material"
import ProductCard from "./ProductCard"
import { Link } from "react-router"

const ProductList = ({products}) => {
  return (
    <>
    <Container maxWidth="lg" sx={{ mt: 2 }}>
      <Typography variant="h4" component="h1" gutterBottom>
      Products
      </Typography>
      <Grid container spacing={1}>
        {
          products.map(product =>
            <Link to={`/products/${product.id}`} key={product.id}>
              <ProductCard
                title={product.title}
                shortDescription={product.shortDescription}
                images={product.images}
                id={product.id}
                priceInCents={product.priceInCents}
                rating={product.rating}
              />
            </Link>
          )
        }
      </Grid>
    </Container>
    </>
  )
}

export default ProductList