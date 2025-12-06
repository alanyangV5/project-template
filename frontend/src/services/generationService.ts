import { generateImageRequest } from '@/api/generate-image'
import { generateVideoRequest } from '@/api/generate-video'
import { getTaskStatusRequest } from '@/api/get-task-status'

export const generationService = {
  generateImage: generateImageRequest,
  generateVideo: generateVideoRequest,
  getTaskStatus: getTaskStatusRequest
}
