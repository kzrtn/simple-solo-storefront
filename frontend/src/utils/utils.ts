const centsToDollars = (originalPrice:string):string => {
  return (Number(originalPrice) / 100).toFixed(2).toString()
}

export {
  centsToDollars
}