import { useEffect, useState } from 'react'
import { type EmblaOptionsType } from 'embla-carousel'
import useEmblaCarousel from 'embla-carousel-react'
import {
  NextButton,
  PrevButton,
  usePrevNextButtons
} from './EmblaCarouselArrowButtons.tsx'

type PropType = {
  slides: string[]
  options?: EmblaOptionsType
}

const LargeImageCarousel = (props: PropType) => {
  const { slides, options } = props
  const [emblaRef, emblaApi] = useEmblaCarousel()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])
  const selectedSlide = slides[selectedIndex]

  const {
    onPrevButtonClick,
    onNextButtonClick
  } = usePrevNextButtons(emblaApi)

  useEffect(() => {
    if (!emblaApi) return

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap())
    }

    const onReInit = () => {
      setScrollSnaps(emblaApi.scrollSnapList().map((_, index) => index))
      onSelect()
    }

    onReInit()
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onReInit)

    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onReInit)
    }
  }, [emblaApi])

  return (
    <div>
      <div className="embla">
        <div className="product_embla_large" ref={emblaRef}>
          <div className="embla__container">
            {slides.map((index) => (
              <div className="embla__slide" key={index}>
                <img
                  src={index}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="embla__controls">
          <div className="embla__buttons" style={{ filter: "drop-shadow(0 1px 2px black)" }}>
            <PrevButton onClick={onPrevButtonClick} />
            <NextButton onClick={onNextButtonClick} />
          </div>
          <div className="embla__dots" style={{ filter: "drop-shadow(0 1px 2px black)" }}>
            {scrollSnaps.map((index) => (
              <button
                key={index}
                className={`embla__dot${selectedIndex === index ? ' embla__dot--selected' : ''}`}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                aria-current={selectedIndex === index ? 'true' : undefined}
                onClick={() => emblaApi?.scrollTo(index)}
              />
            ))}
          </div>
        </div>
      </div>
      <div style={{display: 'flex', justifyContent: 'center', maxWidth: '100%', overflowX: 'auto'}}>
          {slides.map((image, index) => {
            if (Number(index) === selectedIndex) {
              return (
                <img key={`small-${index}`} style={{ width: '3rem', border: '2px solid #536a9b', margin: '2px'}}
                  src={image}
                />
              )
            } else {
              return (
                <img key={`small-${index}`} style={{ width: '3rem', border: '1px solid #d1d1d1', margin: '2px'}} onClick={() => emblaApi?.scrollTo(Number(index))}
                  src={image}
                />
              )
            }
          })}
      </div>
    </div>
  )
}

export default LargeImageCarousel