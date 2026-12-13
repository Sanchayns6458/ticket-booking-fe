// Every response from the Go API has this shape.
export type ApiResponse<T> = {
  status: boolean
  message: string
  data?: T
}
