import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'
import NoImage from '../assets/No_Image_Available.jpg'

const ProductCard = ({image, title, shortDescription}: {title: string, shortDescription: string}) => {
  return (
    <Card variant="outlined" sx={{ p: 1.5, width: 250, height: 250 }}>
      {!image && (
        <img
          src={NoImage}
          style={{maxHeight: '150px', width: '250px'}}
        />
      )}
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