import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from 'src/environments/environment.prod';
import { RespuestaNoticias } from '../interfaces/inteface';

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

  public cargarCategoria(categoria: string) {
    // llamar a la api y meterlo a un observable
    let respuesta: Observable<RespuestaNoticias> =
      this.leerCategoriasHttpClient.get<RespuestaNoticias>(
        this.apiUrl +
          '/top-headlines?country=us&category=' +
          categoria +
          '&apiKey=' +
          this.apiKey
      );
    console.log('¿La API responde un observable?' + respuesta);
    respuesta.subscribe((data) => {
      if (data && data.totalResults !== undefined) {
        // avisamos al observable datos$ que se recibe un valor nuevo
        console.log(
          'El totalResults ' +
            data.totalResults +
            ' de la categoria ' +
            categoria
        );
        this.datosSubject.next({
          categoria: categoria,
          totalResults: data.totalResults,
        });
      } else {
        console.error(
          'La propiedad totalResults no esta en la respuesta ',
          data
        );
      }
    });
  }

  // Método para limpiar los datos acumulados
  public limpiarCategorias() {
    this.datosSubject.next(undefined);
  }
}
