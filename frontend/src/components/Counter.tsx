import { useState, useImperativeHandle } from 'react'

import Card from '@mui/material/Card'
import Button from '@mui/material/Button'

const Counter = (props) => {
  const [count, setCount] = useState(null)

  useImperativeHandle(props.ref, () => {
    return count
  })

  return (
    <Card
    variant='outlined'
    color='info'
    sx={{
      width: "fit-content",
      mt: 1.5,
      mb: 1.5,
    }}
  >
    <Button
      variant='text'
      color='inherit'
      onClick={() => {if(count > 1){setCount(count - 1)}}}
    >
      -
    </Button>
    <span style={{marginLeft: '2rem', marginRight: '2rem'}}>{count}</span>
    <Button
      variant='text'
      color='inherit'
      onClick={() => setCount(count + 1)}
    >
      +
    </Button>
  </Card>
  )
}

export default Counter