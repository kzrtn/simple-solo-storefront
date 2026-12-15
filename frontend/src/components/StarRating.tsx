import { Typography } from "@mui/material";

const StarRating = ({id, ratingOutOfFive, size}: { id: string; ratingOutOfFive: number; size: 'small' | 'medium' | 'large' }) => {
  let starWidth
  let starHeight 
  let scale
  let compensationWidth
  let fontSize

  switch (size) {
    case 'small':
      starWidth = 16
      starHeight = 19
      scale = 0.1
      compensationWidth = 0
      fontSize = '0.8rem'
      break
    case 'medium':
      starWidth = 21
      starHeight = 25
      scale = 0.15
      compensationWidth = 2
      fontSize = '1rem'
      break
    case 'large':
      starWidth = 32
      starHeight = 38
      scale = 0.2
      compensationWidth = 2
      fontSize = '1.4rem'
      break
    default:
      starWidth = 16
      starHeight = 19
      scale = 0.1
      compensationWidth = 0
      fontSize = '0.8rem'
      break
  }
  const TOTAL_WIDTH = starWidth * 5
  const TOTAL_HEIGHT = starHeight + 4
  const r = Math.min(5, Math.max(0, ratingOutOfFive))
  const FULL_STARS = 5
  const filledWidth = Math.round(((r / FULL_STARS) * TOTAL_WIDTH + compensationWidth + Number.EPSILON) * 10) / 10;

  return (
    <div style={{display: 'flex', alignItems: 'center', marginTop: '0.2rem'}}>
      <svg width={TOTAL_WIDTH} height={TOTAL_HEIGHT} viewBox={`0 0 ${TOTAL_WIDTH} ${TOTAL_HEIGHT}`} fill="none">
        <defs>
          <pattern id={`star-${id}`} x="0" y="0" width={starWidth} height={starHeight} patternUnits="userSpaceOnUse">
            <path
              d="M100 40.9046L116.693 81.5965L117.391 83.299L119.225 83.4481L162.648 86.9777L129.533 115.739L128.165 116.927L128.58 118.691L138.683 161.635L101.58 138.657L100 137.679L98.4205 138.657L61.3169 161.635L71.4203 118.691L71.8352 116.927L70.4672 115.739L37.3525 86.9777L80.775 83.4481L82.6091 83.299L83.3075 81.5965L100 40.9046Z"
              fill="white"
              stroke="#cccccc"
              strokeWidth="6"
              transform={`translate(-2.5 0) scale(${scale})`}
            />
          </pattern>
          <pattern id={`star-filled-${id}`} x="0" y="0" width={starWidth} height={starHeight} patternUnits="userSpaceOnUse">
            <path
              d="M100 40.9046L116.693 81.5965L117.391 83.299L119.225 83.4481L162.648 86.9777L129.533 115.739L128.165 116.927L128.58 118.691L138.683 161.635L101.58 138.657L100 137.679L98.4205 138.657L61.3169 161.635L71.4203 118.691L71.8352 116.927L70.4672 115.739L37.3525 86.9777L80.775 83.4481L82.6091 83.299L83.3075 81.5965L100 40.9046Z"
              fill="#ffcc00"
              stroke="#ffcc00"
              strokeWidth="7"
              transform={`translate(-2.5 0) scale(${scale})`}
            />
          </pattern>
        </defs>
        <rect x="0" y="0" width={TOTAL_WIDTH} height={TOTAL_HEIGHT} fill={`url(#star-${id})`} />
        <rect x="0" y="0" width={filledWidth} height={TOTAL_HEIGHT} fill={`url(#star-filled-${id})`} />
      </svg>
      <Typography variant="body1" color="textDisabled" sx={{ ml: 0.5, fontSize: fontSize, marginTop: '2px' }}>
        ({ratingOutOfFive})
      </Typography>
    </div>
  )
}

export default StarRating