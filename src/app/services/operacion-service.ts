import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PeticionService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'API_URL';
  private readonly baseUrl2 = 'API_URL';
  private readonly headers = new HttpHeaders({});

  // Signals  objeto o array
  peticionGetObj = signal<any>({});
  peticionGetArray = signal<any[]>([]);
  peticionPostObj = signal<any>({});
  peticionPostArray = signal<any>([]);

  // Método GET genérico
  getData() {
    // const paramsQuery = new HttpParams().set(param, value)
    this.http.get<any>(`${this.baseUrl}/`, { headers: this.headers }).subscribe({
      next: (data) => {
        console.log('GET Exitoso:', { data });
        // this.peticionGetObj.set(data);
        // this.peticionGetArray.set(data);
      },
      error: (err) => console.error('Error en GET:', err.message),
    });
  }

  // Método POST genérico
  postData(body: any) {
    this.http.post<any>(`${this.baseUrl}/`, body, { headers: this.headers }).subscribe({
      next: (data) => {
        console.log('POST Exitoso:', data);
        // this.peticionPost.set(data);
        // this.peticionPostArray.set(data);
      },
      error: (err) => console.error('Error en POST:', err.message),
    });
  }
}
