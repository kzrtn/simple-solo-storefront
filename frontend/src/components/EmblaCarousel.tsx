import { useEffect, useState } from 'react'
import { type EmblaOptionsType } from 'embla-carousel'
import useEmblaCarousel from 'embla-carousel-react'
import {
  NextButton,
  PrevButton,
  usePrevNextButtons
} from './EmblaCarouselArrowButtons.tsx'
import { Link } from 'react-router'
import Container from '@mui/material/Container'

type PropType = {
  slides: [{
    title: string,
    tagline: string,
    image: string,
    align: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right' | 'center',
    buttonText: string,
    buttonLink: string
  }]
  options?: EmblaOptionsType
}

const EmblaCarousel = (props: PropType) => {
  const { slides, options } = props
  const [emblaRef, emblaApi] = useEmblaCarousel(options)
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

  useEffect(() => {
    if (!emblaApi || slides.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const intervalId = window.setInterval(() => {
      emblaApi.scrollNext()
    }, 10000)

    return () => window.clearInterval(intervalId)
  }, [emblaApi, slides.length])

  return (
    <div className="embla">
      {selectedSlide && (
        <Container maxWidth="lg" className="embla__cta-layout">
          <div className={`embla__cta_container embla__cta_container--align-${selectedSlide.align}`}>
            <div className="embla__text">
              <h1>{selectedSlide.title}</h1>
              <h3>{selectedSlide.tagline}</h3>
              <Link to={selectedSlide.buttonLink}>
                <button className="embla__cta-button">{selectedSlide.buttonText}</button>
              </Link>
            </div>
          </div>
        </Container>
      )}
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">
          {slides.map((index) => (
            <div className="embla__slide" key={index.title}>
              <div className="embla__slide__number">
                <img
                  src={index.image}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="embla__controls">
        <div className="embla__buttons">
          <PrevButton onClick={onPrevButtonClick} />
          <NextButton onClick={onNextButtonClick} />
        </div>
        <div className="embla__dots">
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
  )
}

export default EmblaCarousel