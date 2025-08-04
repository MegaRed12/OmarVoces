export interface Input {
  isRequired?: boolean
  errorMessage?: string
  label: string
  type: string
  name: string
  options?: Array<{ value: string; label: string }>
}