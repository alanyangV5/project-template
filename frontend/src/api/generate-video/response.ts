/**
 * Response Data for Generate Video
 */
export interface GenerateVideoResponse {
  task_id: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  created_at: string
}
