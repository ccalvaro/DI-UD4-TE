import { Component, ElementRef, OnInit, Renderer2 } from '@angular/core';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-line-chart',
  templateUrl: './line-chart.component.html',
  styleUrls: ['./line-chart.component.scss'],
  standalone: false,
})
export class LineChartComponent implements OnInit {
  // Atributo que almacena los datos del chart
  public chart!: Chart;

  categorias: string[] = [
    'business',
    'entertainment',
    'general',
    'technology',
    'health',
    'science',
    'sports',
  ];

  constructor(private eleRef: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    console.log('Ejecuta line-chart');
    this.inicializarChart();
  }

  private inicializarChart() {
    // Los datos que usaremos
    const data = {
      labels: this.categorias,
      datasets: [
        {
          label: 'Categorias hardcodeadas',
          data: [65, 59, 80, 81, 56, 55, 40],
          fill: false,
          borderColor: 'rgb(75, 192, 192)',
          tension: 0.1,
        },
      ],
    };

    // Crear el html para cargarlo en el tab
    const div = this.renderer.createElement('div');
    // Propiedades del div
    this.renderer.setStyle(div, 'width', '100%');
    this.renderer.setStyle(div, 'height', '100%');
    this.renderer.setStyle(div, 'margin', 'auto');
    this.renderer.setStyle(div, 'text-align', 'center');
    // crear atributo id para el div
    this.renderer.setAttribute(
      div,
      'id',
      'contenedorlineChart'
    );

    // crear el canvas
    const canvas = this.renderer.createElement('canvas');
    this.renderer.setAttribute(canvas, 'id', 'lineChart');

    // meter el canvas en el div, y el dive en el html
    this.renderer.appendChild(div, canvas);
    this.renderer.appendChild(this.eleRef.nativeElement, div);

    // Creación de la gráfica
    // lineChart es el id en html
    this.chart = new Chart(canvas, {
      type: 'line',
      data: data,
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

    // El tamaño del canvas
    this.chart.canvas.width = 100;
    this.chart.canvas.height = 100;
  }
}
