/**
 * Response Data for Get Task Status
 */
export interface GetTaskStatusResponse {
  task_id: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  progress: number
  result_url?: string
  error?: string
}
