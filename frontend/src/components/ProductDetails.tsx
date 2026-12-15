import { Container, Grid, Typography } from "@mui/material"
import Card from '@mui/material/Card'
import StarRating from "./StarRating"

const ProductDetails = ({product}) => {
  return (
    <>
    <Container maxWidth="lg" sx={{ mt: 2 }}>
      {product && (
        <>
          <Grid>
            <Card variant="outlined" sx={{ p: 1.5 }}>
              <Typography variant="h4" component="h1" gutterBottom>
              {product.title}
              </Typography>
              <p>{product.shortDescription}</p>
              <StarRating id={product.id} ratingOutOfFive={4.5} />
            </Card>
          </Grid>
        </>
      )}
    </Container>
    </>
  )
}

export default ProductDetails