import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface RequestOptions {
  headers?: HttpHeaders | Record<string, string | string[]>;
  params?: HttpParams | Record<string, string | number | boolean>;
}

@Injectable({
  providedIn: 'root'
})
export class HttpService {
  private readonly baseUrl = environment.apiBaseUrl;

  constructor(private readonly http: HttpClient) {}

  get<T>(url: string, options?: RequestOptions): Observable<T> {
    return this.http.get<T>(this.buildUrl(url), options);
  }

  post<TResponse, TBody = unknown>(
    url: string,
    body: TBody,
    options?: RequestOptions
  ): Observable<TResponse> {
    return this.http.post<TResponse>(this.buildUrl(url), body, options);
  }

  put<TResponse, TBody = unknown>(
    url: string,
    body: TBody,
    options?: RequestOptions
  ): Observable<TResponse> {
    return this.http.put<TResponse>(this.buildUrl(url), body, options);
  }

  patch<TResponse, TBody = unknown>(
    url: string,
    body: TBody,
    options?: RequestOptions
  ): Observable<TResponse> {
    return this.http.patch<TResponse>(this.buildUrl(url), body, options);
  }

  delete<T>(url: string, options?: RequestOptions): Observable<T> {
    return this.http.delete<T>(this.buildUrl(url), options);
  }

  private buildUrl(url: string): string {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return url;
    }

    return `${this.baseUrl}/${url.replace(/^\/+/, '')}`;
  }
}
