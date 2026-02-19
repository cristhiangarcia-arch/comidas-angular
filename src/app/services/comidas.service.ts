import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse, Comida, CreateComidaDto, UpdateComidaDto } from '../models/comida';

@Injectable({
  providedIn: 'root',
})
export class ComidasService {
  private readonly baseUrl = 'https://api-recu-sport-shop.vercel.app/api/v2/comida';

  constructor(private http: HttpClient) {}

  getPaged(page = 1): Observable<ApiResponse> {
    const params = new HttpParams().set('page', String(page));

    return this.http.get<ApiResponse>(`${this.baseUrl}/get/paged-comidas`, { params });
  }

  getOne(id: string): Observable<Comida> {
    return this.http.get<Comida>(`${this.baseUrl}/get/one-comida/${id}`);
  }

  create(dto: CreateComidaDto): Observable<Comida> {
    return this.http.post<Comida>(`${this.baseUrl}/post/add-comida`, dto);
  }

  update(id: string, dto: UpdateComidaDto): Observable<Comida> {
    return this.http.patch<Comida>(`${this.baseUrl}/patch/update-comida/${id}`, dto);
  }

  delete(id: string): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/delete/${id}`);
  }
}
