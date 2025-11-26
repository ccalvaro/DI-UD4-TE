import { Component, Input, OnInit } from '@angular/core';
import { Chart } from 'chart.js';

import { GestionApi } from 'src/app/servicios/gestion-api';

@Component({
  selector: 'app-bar-chart',
  templateUrl: './bar-chart.component.html',
  styleUrls: ['./bar-chart.component.scss'],
  standalone: false
})
export class BarChartComponent  implements OnInit {

  // Para pasar los datos desde home
  @Input() backgroundColorCat: string[] = [];
  @Input() borderColorCat: string[] = [];
  @Input() categorias: string[] = [];
  
  // almacenar los datos del chart
  public chart!: Chart;

  // Objeto apiData
  public apiData: { categoria: string; totalResults: number }[] = [];


  constructor(private gestionApiService: GestionApi) { }

  ngOnInit() {

    // Aquí se inicializa el chart

    // suscribirse al servicio
    this.gestionApiService.datos$.subscribe((datos) => {
      if (datos != undefined) {
        this.apiData.push(datos);
        this.chart.update();
      }
    });
  }

}
