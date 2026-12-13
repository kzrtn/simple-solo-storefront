import { Container, Grid, Typography } from "@mui/material"
import Card from '@mui/material/Card'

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
            </Card>
          </Grid>
        </>
      )}
    </Container>
    </>
  )
}

export default ProductDetails