import Card from '@mui/material/Card'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import StarRating from './StarRating'
import NoImage from '../assets/No_Image_Available.jpg'

import SmallImageCarousel from './SmallImageCarousel'
import { type EmblaOptionsType } from 'embla-carousel'

import { centsToDollars } from '../utils/utils.ts'

import AppleImage1 from '../assets/apple1.jpg'
import AppleImage2 from '../assets/apple2.jpg'
import AppleImage3 from '../assets/apple3.webp'


const OPTIONS: EmblaOptionsType = { loop: true }
const SLIDES = [AppleImage1, AppleImage2, AppleImage3]

interface ProductCard {
  id: string
  title: string
  shortDescription: string
  images: string[]
  priceInCents: string
  rating: number
}

const ProductCard = (props: ProductCard) => {
  const {id, images, title, shortDescription, priceInCents, rating} = props
  const ratingNumber = Number(rating)
  return (
    <Card variant="outlined" sx={{ p: '0.8rem', width: 280, height: 430, position: 'relative' }}>
      {!images && (
        <div>
          <SmallImageCarousel slides={SLIDES} options={OPTIONS} />
        </div>
      )}
      <Box
        sx={{
          height: '5.5rem',
          marginTop: '0.15rem',
          overflow: 'hidden',
          position: 'relative',
          '&::after': {
            content: '""',
            position: 'absolute',
            inset: 'auto 0 0',
            height: '1.5rem',
            background: 'linear-gradient(to bottom, transparent, #fff)',
          },
        }}
      >
        <Typography variant="h6" component="h2">
          <b>{title}</b>
        </Typography>
        <Typography variant="body2">
          {shortDescription}
        </Typography>
      </Box>
      <div style={{ position: 'absolute', bottom: '0.8rem'}}>
        <StarRating ratingOutOfFive={ratingNumber} id={id} size='small' />
        <Typography variant="h6">
          <b>${centsToDollars(priceInCents)}</b>
        </Typography>
      </div>
    </Card>
  )
}

export default ProductCard