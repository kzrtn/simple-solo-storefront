import EmblaCarousel from './EmblaCarousel'
import { type EmblaOptionsType } from 'embla-carousel'

import StockImage1 from '../assets/stock1.png'
import StockImage2 from '../assets/stock2.png'
import StockImage3 from '../assets/stock3.png'
import StockImage4 from '../assets/stock4.png'
import StockImage5 from '../assets/stock5.png'

const OPTIONS: EmblaOptionsType = { loop: true }
const SLIDES = [
  {
    title: 'Our Great Product',
    tagline: 'Experience the best quality and performance with our product.',
    image: StockImage1,
    align: 'bottom-left',
    buttonText: 'Shop Now',
    buttonLink: '/products'
  },
  {
    title: 'Another title here',
    tagline: 'Just something you could keep in mind',
    image: StockImage2,
    align: 'bottom-right',
    buttonText: 'Find out more',
    buttonLink: '/products'
  },
  {
    title: 'Come visit us at our physical stores',
    tagline: 'We offer free samples and in-store pickup for your convenience.',
    image: StockImage3,
    align: 'top-left',
    buttonText: 'Find us',
    buttonLink: '/products'
  },
  {
    title: 'This is a longer title up here on the top right',
    tagline: 'With a similarly long tagline text for you to read and consider. It is long and long and long.',
    image: StockImage4,
    align: 'top-right',
    buttonText: 'Find us',
    buttonLink: '/products'
  },
  {
    title: 'Centered text',
    tagline: 'You can easily center text and the call to action button.',
    image: StockImage5,
    align: 'center',
    buttonText: 'Try me',
    buttonLink: '/products'
  },
]

const LandingPage = () => {
  return (
    <div>
      <EmblaCarousel slides={SLIDES} options={OPTIONS} />
    </div>
  )
}

export default LandingPage