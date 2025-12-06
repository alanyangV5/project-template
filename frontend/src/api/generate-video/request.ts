/**
 * Request Parameters for Generate Video
 */
export interface GenerateVideoRequest {
  prompt: string
  duration?: number
  fps?: number
  style?: string
}
