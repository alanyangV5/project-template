/**
 * Request Parameters for Generate Image
 */
export interface GenerateImageRequest {
  prompt: string
  width?: number
  height?: number
  style?: string
  steps?: number
  cfg_scale?: number
}
