import { httpService, type HttpConfig } from '@/services/common'
import { API_URLS } from '../urls'
import type { GetTaskStatusResponse } from './response'
import type { GetTaskStatusRequest } from './request'

/**
 * API: Get Task Status
 * Method: POST
 * Path: /status
 */
export const getTaskStatusRequest = (data: GetTaskStatusRequest, config?: HttpConfig) => {
  return httpService.post<GetTaskStatusResponse>(API_URLS.generation.status, data, config)
}
