import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'
import NoImage from '../assets/No_Image_Available.jpg'

import ProductSmallImageCarousel from './ProductSmallImageCarousel'
import { type EmblaOptionsType } from 'embla-carousel'

import AppleImage1 from '../assets/apple1.jpg'
import AppleImage2 from '../assets/apple2.jpg'
import AppleImage3 from '../assets/apple3.webp'
import StarRating from './StarRating'

const OPTIONS: EmblaOptionsType = { loop: true }
const SLIDES = [AppleImage1, AppleImage2, AppleImage3]

const ProductCard = ({id, images, title, shortDescription}: {title: string, shortDescription: string}) => {
  return (
    <Card variant="outlined" sx={{ p: 1.5, width: 250, height: 350 }}>
      {!images && (
        <div>
          <ProductSmallImageCarousel slides={SLIDES} options={OPTIONS} />
        </div>
      )}
      <Typography variant="h6" component="h2">
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {shortDescription}
      </Typography>
      <StarRating id={id} ratingOutOfFive={4.5} />
    </Card>
  )
}

export default ProductCard