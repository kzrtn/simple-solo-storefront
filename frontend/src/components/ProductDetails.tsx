import { useState } from 'react'
import { Container, Grid, Typography } from "@mui/material"
import { Box } from "@mui/material"
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'

import Button from '@mui/material/Button'

import LargeImageCarousel from './LargeImageCarousel'
import { type EmblaOptionsType } from 'embla-carousel'
import { centsToDollars } from '../utils/utils.ts'

import AppleImage1 from '../assets/apple1.jpg'
import AppleImage2 from '../assets/apple2.jpg'
import AppleImage3 from '../assets/apple3.webp'
import StarRating from './StarRating'

const OPTIONS: EmblaOptionsType = { loop: true }
const SLIDES = [AppleImage1, AppleImage2, AppleImage3]

const Counter = () => {
  const [count, setCount] = useState(0)
  return (
    <Card
    variant='outlined'
    color='info'
    sx={{
      width: "fit-content",
      mt: 1.5,
      mb: 1.5,
    }}
  >
    <Button
      variant='text'
      color='inherit'
      onClick={() => {if(count > 1){setCount(count - 1)}}}
    >
      -
    </Button>
    <span style={{marginLeft: '2rem', marginRight: '2rem'}}>{count}</span>
    <Button
      variant='text'
      color='inherit'
      onClick={() => setCount(count + 1)}
    >
      +
    </Button>
  </Card>
  )
}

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
          <Typography variant="h4" gutterBottom>
          {product.title}
          </Typography>
          <StarRating id={product.id} ratingOutOfFive={product.rating} size='medium' />
          <Typography variant="body1" sx={{marginTop: 1.5}}>
            {product.shortDescription}
          </Typography>
          <Typography variant="h5" sx={{marginTop: 1.5}}>
            <b>{centsToDollars(product.priceInCents)}</b>
          </Typography>
          {Counter()}
          <Button variant='contained' color='primary'>Add to cart</Button>
        </Box>
      </Grid>
      <Card sx={{mt: 2}}>
        <CardContent>
          <Typography variant="h5" sx={{mb: 1}}>
            Product Details
          </Typography>
          <Box sx={{ '& p': { mb: '0.5rem' } }}>
          <p>Crisp, juicy, and sweet with just a hint of tartness. Each Honeycrisp apple delivers the signature "crunch" that shatters rather than squishes. Perfect for snacking, salads, or baking. Grown in small orchards and hand-picked at peak ripeness.</p>
          <p>A densely sweet apple with a firm, crisp texture and low acidity. Ideal for eating out of hand, slicing into salads, or pairing with cheese. Ships fresh from our growers and stays crisp for weeks when refrigerated.</p>
          <p>Bright green, tart, and refreshingly bold. The classic baking apple — holds its shape in pies and tarts while adding a zesty contrast to sweet desserts. Also excellent for apple sauce and cider.</p>
          <p>Mildly sweet with a delicate aroma and crisp flesh that never gets mealy. A family favorite for lunchboxes, smoothies, and overnight oats. Our Galas are picked early for a balanced sweet-tart finish.</p>
          <p>Deep red skin and a classic mellow sweetness. A nostalgic favorite that's great for slicing, layering on sandwiches, or enjoying whole with a light dusting of cinnamon sugar.</p>
          <p>Can't decide? Grab our curated box featuring six varieties from this season's harvest. Rotating selection based on availability — expect a balance of sweet, tart, and everything in between. Ships in recyclable packaging, guaranteed fresh on arrival.</p>
          </Box>
        </CardContent>
      </Card>
      <Card sx={{mt: 2}}>
        <CardContent>
          <Typography variant="h5" sx={{mb: 1}}>
            Reviews
          </Typography>
          some content here
        </CardContent>
      </Card>
    </Container>
    </>
  )
}

export default ProductDetails