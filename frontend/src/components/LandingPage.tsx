import EmblaCarousel from './EmblaCarousel'
import { type EmblaOptionsType } from 'embla-carousel'

import Miku from '../assets/miku-sky.png'
import NoImage from '../assets/No_Image_Available.jpg'

const OPTIONS: EmblaOptionsType = { loop: true }
const SLIDES = [ Miku, NoImage ]

const LandingPage = () => {
  return (
    <div>
      <EmblaCarousel slides={SLIDES} options={OPTIONS} />
    </div>
  )
}

export default LandingPage