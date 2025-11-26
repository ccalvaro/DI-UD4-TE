import { Component, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';
import { Chart } from 'chart.js/auto';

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
      if (datos === undefined) {
        // Limpiar los datos del componente
        this.apiData = [];
        // Salir sin hacer nada más
        return; 
      }
      if (datos != undefined) {
        this.apiData.push(datos);
        this.actualizarChart();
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
    this.renderer.setStyle(div, 'min-height', '300px');
    this.renderer.setStyle(div, 'height', '40vh');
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

    this.chart = new Chart(canvas, {
      // tipo de la grafica
      type: 'bar',
      // origen de datos (justo arriba)
      data: {
        labels: [],
        datasets: [],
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

  private actualizarChart() {
    const datasetsByCompany: {
      [key: string]: {
        label: string;
        data: number[];
        backgroundColor: string[];
        borderColor: string[];
        borderWidth: number;
      };
    } = {};

    this.apiData.forEach(
      (row: { categoria: string; totalResults: number }, index: number) => {
        const categoria = row.categoria;
        const totalResults = row.totalResults;

        if (!datasetsByCompany[categoria]) {
          datasetsByCompany[categoria] = {
            label: 'Valores de ' + categoria,
            data: [],
            backgroundColor: [this.backgroundColorCat[index]],
            borderColor: [this.borderColorCat[index]],
            borderWidth: 1,
          };
        }

        // Asignar los datos al dataset
        datasetsByCompany[categoria].data[index] = totalResults;
        datasetsByCompany[categoria].backgroundColor[index] =
          this.backgroundColorCat[index];
        datasetsByCompany[categoria].borderColor[index] =
          this.borderColorCat[index];
      }
    );

    this.chart.data.labels = [];
    this.apiData.forEach((row: { categoria: string; totalResults: number }) => {
      if (this.chart.data.labels) {
        this.chart.data.labels.push(row.categoria);
      }
    });

    this.chart.data.datasets = Object.values(datasetsByCompany);
    this.chart.update();

    /*

   */
  }
}
