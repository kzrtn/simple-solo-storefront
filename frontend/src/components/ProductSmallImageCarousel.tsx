import { useState, useEffect, useRef } from 'react'
import { type EmblaOptionsType } from 'embla-carousel'
import useEmblaCarousel from 'embla-carousel-react'
import Fade from 'embla-carousel-fade'

type PropType = {
  slides: string[]
  options?: EmblaOptionsType
}

const ProductSmallImageCarousel = (props: PropType) => {
  const { slides, options } = props
  const [emblaRef, emblaApi] = useEmblaCarousel(options, [Fade()])
  const [isHovered, setIsHovered] = useState(false);
  
  useEffect(() => {
    if (!emblaApi) return

    if (!isHovered) {
      emblaApi.scrollTo(0)
      return
    }

    if (slides.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let intervalId: number | undefined

    const timeoutId = window.setTimeout(() => {
      emblaApi.scrollNext()
      intervalId = window.setInterval(() => emblaApi.scrollNext(), 2000)
    }, 500)

    return () => {
      window.clearTimeout(timeoutId)
      window.clearInterval(intervalId)
    }
  }, [emblaApi, isHovered, slides.length])

  return (
    <div className="embla" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      <div className="product_embla_small" ref={emblaRef}>
        <div className="embla__container">
          {slides.map((index) => (
            <div className="embla__slide" key={index}>
              <div className="embla__slide__number">
                <img
                  src={index}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProductSmallImageCarousel