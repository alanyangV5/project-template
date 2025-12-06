import { ref, onUnmounted } from 'vue'
import { generationService } from '@/services/generationService'
import type { GenerateImageRequest } from '@/api/generate-image/request'

export function useGeneration() {
  const isGenerating = ref(false)
  const generatedImage = ref('')
  const error = ref('')
  let pollInterval: ReturnType<typeof setInterval> | null = null

  const generate = async (params: GenerateImageRequest) => {
    isGenerating.value = true
    generatedImage.value = ''
    error.value = ''

    try {
      const response = await generationService.generateImage(params)
      const taskId = response.task_id

      // Start polling
      pollInterval = setInterval(async () => {
        try {
          const statusRes = await generationService.getTaskStatus({ task_id: taskId })

          if (statusRes.status === 'completed' && statusRes.result_url) {
            stopPolling()
            generatedImage.value = statusRes.result_url
            isGenerating.value = false
          } else if (statusRes.status === 'failed') {
            stopPolling()
            error.value = 'Generation failed'
            isGenerating.value = false
          }
        } catch (e) {
          stopPolling()
          error.value = 'Network error during polling'
          isGenerating.value = false
        }
      }, 1000)
    } catch (e) {
      console.error(e)
      error.value = 'Failed to start generation'
      isGenerating.value = false

      // Fallback for demo
      setTimeout(() => {
        generatedImage.value = 'https://picsum.photos/1024/1024'
        isGenerating.value = false
      }, 2000)
    }
  }

  const stopPolling = () => {
    if (pollInterval) {
      clearInterval(pollInterval)
      pollInterval = null
    }
  }

  onUnmounted(() => {
    stopPolling()
  })

  return {
    isGenerating,
    generatedImage,
    error,
    generate,
  }
}
