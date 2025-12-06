# 封装 Axios HTTP 服务

为了进一步贯彻依赖倒置原则（DIP），我们将对 `axios` 进行封装，使其成为 `services/common` 模块的一部分。

## 1. 定义接口 (`src/services/common/interfaces.ts`)
新增 `IHttpService` 接口和 `HttpResponse` 类型，确保业务层不直接依赖 Axios 的特定类型。

```typescript
export interface HttpResponse<T = any> {
  data: T
  status: number
  statusText: string
  headers: any
}

export interface IHttpService {
  get<T>(url: string, config?: any): Promise<HttpResponse<T>>
  post<T>(url: string, data?: any, config?: any): Promise<HttpResponse<T>>
  put<T>(url: string, data?: any, config?: any): Promise<HttpResponse<T>>
  delete<T>(url: string, config?: any): Promise<HttpResponse<T>>
}
```

## 2. 实现服务 (`src/services/common/http.service.ts`)
创建 `AxiosHttpService` 类，内部管理 Axios 实例、拦截器配置（BaseURL、Token注入、错误处理）。

## 3. 导出实例 (`src/services/common/index.ts`)
实例化 `httpService` 并导出，供全应用使用。

## 4. 重构消费者 (`src/services/generationService.ts`)
将原本直接导入 `api.ts` 的代码修改为使用 `httpService`。

## 5. 清理 (`src/services/api.ts`)
删除旧的 `api.ts` 文件。

---

此方案将确保网络请求层的统一管理和可替换性。
