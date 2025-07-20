export interface RapidApiConfig {
  apiHost: string;
  apiKey: string;
}

export interface FinanceDataBaseHttpResponse<T> {
  status: string;
  request_id: string;
  data: T;
  error?: {
    message: string;
    code: number;
  };
}
