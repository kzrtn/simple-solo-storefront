import { Container, Grid, Typography } from "@mui/material"
import { Box } from "@mui/material"
import Card from '@mui/material/Card'

import LargeImageCarousel from './LargeImageCarousel'
import { type EmblaOptionsType } from 'embla-carousel'

import AppleImage1 from '../assets/apple1.jpg'
import AppleImage2 from '../assets/apple2.jpg'
import AppleImage3 from '../assets/apple3.webp'
import StarRating from './StarRating'

const OPTIONS: EmblaOptionsType = { loop: true }
const SLIDES = [AppleImage1, AppleImage2, AppleImage3, AppleImage1, AppleImage2, AppleImage3, AppleImage1, AppleImage2, AppleImage3, AppleImage1, AppleImage2, AppleImage3]

const ProductDetails = ({product}) => {
  if (!product) return
  return (
    <>
    <Container maxWidth="lg" sx={{ mt: 2 }}>
      <Grid container spacing={1}>
        <Box className="large_carousel_container">
          {!product.images && (
            <div>
              <LargeImageCarousel slides={SLIDES} options={OPTIONS} />
            </div>
          )}
        </Box>
        <Box sx={{ p: 1.5, width: "53%" }}>
          <Typography variant="h4" component="h1" gutterBottom>
          {product.title}
          </Typography>
          <StarRating id={product.id} ratingOutOfFive={product.rating} size='medium' />
          <p>{product.shortDescription}</p>
        </Box>
      </Grid>
    </Container>
    </>
  )
}

export default ProductDetails