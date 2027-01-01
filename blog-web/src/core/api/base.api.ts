import { HttpClient, HttpParams } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { Observable } from "rxjs";


export abstract class BaseApiClient{

  private readonly baseUrl = environment.apiBaseUrl;

  private getUrl(path: string): string {
    return `${this.baseUrl}/${path.replace(/^\/+/, '')}`
  }

  constructor(
    protected readonly http: HttpClient,
  ) { }

  /**
   * get请求
   * @param params 
   * @returns 
   */
  protected get<T>(path: string, params?: HttpParams): Observable<T> {
    return this.http.get<T>(this.getUrl(path), { params });
  }

  /**
   * post请求
   * @param body 
   * @returns 
   */
  protected post<T, B = unknown>(path: string, body: B): Observable<T> {
    return this.http.post<T>(this.getUrl(path), body);
  }

  /**
   * put请求
   * @param body 
   * @returns 
   */
  protected put<T, B = unknown>(path: string, body: B): Observable<T> {
    return this.http.put<T>(this.getUrl(path), body);
  }

  /**
   * patch请求
   * @param body 
   * @returns 
   */
  protected patch<T, B = unknown>(path: string, body: B): Observable<T> {
    return this.http.patch<T>(this.getUrl(path), body);
  }

  /**
   * delete请求
   * @param body 
   * @returns 
   */
  protected delete<T, B = unknown>(path: string, body: B): Observable<T> {
    return this.http.delete<T>(this.getUrl(path), { body });
  }

}