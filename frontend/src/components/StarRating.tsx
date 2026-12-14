const StarRating = ({id, ratingOutOfFive}) => {
  const r = Math.min(5, Math.max(0, ratingOutOfFive));
  const full = Math.floor(r)
  const filledWidth = full * 15 + (r > full ? 0.9 + (r - full) * 13.2 : 0);
  return (
    <svg width="75" height="20" viewBox="0 0 75 20" fill="none">
      <defs>
        <pattern id={`star-${id}`} x="0" y="0" width="15" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M100 40.9046L116.693 81.5965L117.391 83.299L119.225 83.4481L162.648 86.9777L129.533 115.739L128.165 116.927L128.58 118.691L138.683 161.635L101.58 138.657L100 137.679L98.4205 138.657L61.3169 161.635L71.4203 118.691L71.8352 116.927L70.4672 115.739L37.3525 86.9777L80.775 83.4481L82.6091 83.299L83.3075 81.5965L100 40.9046Z"
            fill="white"
            stroke="#cccccc"
            strokeWidth="6"
            transform="translate(-2.5 0) scale(0.1)"
          />
        </pattern>
        <pattern id={`star-filled-${id}`} x="0" y="0" width="15" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M100 40.9046L116.693 81.5965L117.391 83.299L119.225 83.4481L162.648 86.9777L129.533 115.739L128.165 116.927L128.58 118.691L138.683 161.635L101.58 138.657L100 137.679L98.4205 138.657L61.3169 161.635L71.4203 118.691L71.8352 116.927L70.4672 115.739L37.3525 86.9777L80.775 83.4481L82.6091 83.299L83.3075 81.5965L100 40.9046Z"
            fill="#ffcc00"
            stroke="#ffcc00"
            strokeWidth="7"
            transform="translate(-2.5 0) scale(0.1)"
          />
        </pattern>
      </defs>
      <rect x="0" y="0" width="75" height="20" fill={`url(#star-${id})`} />
      <rect x="0" y="0" width={filledWidth} height="20" fill={`url(#star-filled-${id})`} />
    </svg>
  )
}

export default StarRating