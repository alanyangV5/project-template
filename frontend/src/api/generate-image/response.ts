/**
 * Response Data for Generate Image
 */
export interface GenerateImageResponse {
  task_id: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  created_at: string
}
