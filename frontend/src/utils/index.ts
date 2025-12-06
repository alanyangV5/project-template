/**
 * Sleep for a given amount of milliseconds
 */
export const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Format date string
 */
export const formatDate = (date: string | Date) => {
  return new Date(date).toLocaleString()
}

/**
 * Generate a random ID
 */
export const generateId = () => Math.random().toString(36).substring(2, 9)
