import { httpService, type HttpConfig } from '@/services/common'
import { API_URLS } from '../urls'
import type { GenerateVideoRequest } from './request'
import type { GenerateVideoResponse } from './response'

/**
 * API: Generate Video
 * Method: POST
 * Path: /generate/video
 */
export const generateVideoRequest = (data: GenerateVideoRequest, config?: HttpConfig) => {
  return httpService.post<GenerateVideoResponse>(API_URLS.generation.video, data, config)
}
