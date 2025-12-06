import axios, { type AxiosInstance, type AxiosResponse } from 'axios'
import type { IHttpService, ApiResponse, HttpConfig } from './interfaces'

export class AxiosHttpService implements IHttpService {
  private axiosInstance: AxiosInstance

  constructor(baseURL: string, defaultTimeout: number = 60000) {
    this.axiosInstance = axios.create({
      baseURL,
      timeout: defaultTimeout,
    })

    this.setupInterceptors()
  }

  private setupInterceptors() {
    // Request interceptor
    this.axiosInstance.interceptors.request.use(
      (config) => {
        // Add global headers like Auth token here
        return config
      },
      (error) => Promise.reject(error)
    )

    // Response interceptor
    this.axiosInstance.interceptors.response.use(
      (response: AxiosResponse<ApiResponse>) => {
        // Directly return the data part if successful
        const { code, message, data } = response.data
        
        // You can add logic here to handle specific business codes (e.g. '0' or '200' means success)
        // For now we assume the backend follows HTTP status mostly, but we can check code too
        
        return response
      },
      (error) => {
        return Promise.reject(error)
      }
    )
  }

  /**
   * Unified POST method
   * @param url Endpoint URL
   * @param data Request body
   * @param config Custom configuration (timeout, showError, etc.)
   */
  async post<T>(url: string, data: any = {}, config: HttpConfig = {}): Promise<T> {
    const { timeout, showError = true, headers } = config

    try {
      const response = await this.axiosInstance.post<ApiResponse<T>>(url, data, {
        timeout,
        headers
      })
      
      // Return the inner 'data' directly to the caller
      return response.data.data
    } catch (error: any) {
      if (showError) {
        // Show global error alert/toast
        const msg = error.response?.data?.message || error.message || 'Unknown Error'
        alert(`API Error: ${msg}`) // Ideally use a UI Toast component here
      }
      throw error
    }
  }
}
