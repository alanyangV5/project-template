import { httpService, type HttpConfig } from '@/services/common'
import { API_URLS } from '../urls'
import type { GenerateImageRequest } from './request'
import type { GenerateImageResponse } from './response'

/**
 * API: Generate Image
 * Method: POST
 * Path: /generate/image
 */
export const generateImageRequest = (data: GenerateImageRequest, config?: HttpConfig) => {
  return httpService.post<GenerateImageResponse>(API_URLS.generation.image, data, config)
}
