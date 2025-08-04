export const formatNumber = (num: number | string) => {
  if (typeof num === 'string') {
    num = parseInt(num)
  }

  return new Intl.NumberFormat('en-US').format(num)
}