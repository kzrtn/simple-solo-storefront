import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'

const ProductCard = ({title, shortDescription}: {title: string, shortDescription: string}) => {
  return (
    <Card variant="outlined" sx={{ p: 1.5, width: 250 }}>
      <Typography variant="h6" component="h2">
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {shortDescription}
      </Typography>
    </Card>
  )
}

export default ProductCard