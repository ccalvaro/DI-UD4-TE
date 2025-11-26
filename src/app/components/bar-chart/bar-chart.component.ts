import { Component, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';
import { Chart } from 'chart.js';

import { GestionApi } from 'src/app/servicios/gestion-api';

@Component({
  selector: 'app-bar-chart',
  templateUrl: './bar-chart.component.html',
  styleUrls: ['./bar-chart.component.scss'],
  standalone: false,
})
export class BarChartComponent implements OnInit {
  // Para pasar los datos desde home
  @Input() backgroundColorCat: string[] = [];
  @Input() borderColorCat: string[] = [];
  @Input() categorias: string[] = [];

  // almacenar los datos del chart
  public chart!: Chart;

  // Objeto apiData
  public apiData: { categoria: string; totalResults: number }[] = [];

  constructor(
    private gestionApiService: GestionApi,
    private elemRef: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit() {
    // Aquí se inicializa el chart
    console.log('Inicializa bar-chart');
    this.inicializarChart();

    // suscribirse al servicio
    this.gestionApiService.datos$.subscribe((datos) => {
      if (datos != undefined) {
        this.apiData.push(datos);
        this.chart.update();
      }
    });
  }

  private inicializarChart() {
    // Conseguir los datos
    this.categorias.forEach((elemento) => {
      this.gestionApiService.cargarCategoria(elemento);
    });

    // Crear los elementos HTML para cargarlos dinámicamente

    // Elemento div
    const div = this.renderer.createElement('div');
    // Propiedades del div
    this.renderer.setStyle(div, 'width', '100%');
    this.renderer.setStyle(div, 'height', '100%');
    this.renderer.setStyle(div, 'margin', 'auto');
    this.renderer.setStyle(div, 'text-align', 'center');
    // Ahora añadir el atributo ID al div
    this.renderer.setAttribute(div, 'id', 'containerbarChart');

    // Crear el elemento canvas
    const canvas = this.renderer.createElement('canvas');
    // Añadir el atributo id al canvas
    this.renderer.setAttribute(canvas, 'id', 'BarChart');

    // Agregar el canvas al div
    this.renderer.appendChild(div, canvas);
    // Agregar el div al elemento actual del componente
    this.renderer.appendChild(this.elemRef.nativeElement, div);

    // Crear la gráfica

    const datasetsByCategory: {
      label: string[];
      data: number[];
      backgroundColor: string[];
      borderColor: string[];
      borderWidth: number;
    }[] = [];

    this.chart = new Chart(canvas, {
      // tipo de la grafica
      type: 'bar',
      // origen de datos (justo arriba)
      data: {
        labels: [],
        datasets: []
      },
      // opciones del grafico
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
          },
        },
        plugins: {
          legend: {
            labels: {
              boxWidth: 0,
              font: {
                size: 16,
                weight: 'bold',
              },
            },
          },
        },
      },
    });
  }
}
