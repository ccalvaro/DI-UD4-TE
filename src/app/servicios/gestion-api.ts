import { HttpClient  } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root',
})
export class GestionApi {

  // las variables de entorno para hacer la consulta a la api
  apiKey: string = environment.apiKey;
  apiUrl: string = environment.apiUrl;

  constructor(private leerCategoriasHttpClient: HttpClient) {}

  
}
