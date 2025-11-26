import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root',
})
export class GestionApi {
  // las variables de entorno para hacer la consulta a la api
  apiKey: string = environment.apiKey;
  apiUrl: string = environment.apiUrl;

  // BehaviorSubject tipo json (categoria y totalResults o undefined)
  private datosSubject: BehaviorSubject<
    { categoria: string; totalResults: number } | undefined
  > = new BehaviorSubject<
    { categoria: string; totalResults: number } | undefined
  >(undefined);

  // Observable datos$ para los cambios que vienen desde API
  public datos$: Observable<
    { categoria: string; totalResults: number } | undefined
  > = this.datosSubject.asObservable();

  constructor(private leerCategoriasHttpClient: HttpClient) {}
}
