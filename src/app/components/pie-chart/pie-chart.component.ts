import { Component, ElementRef, OnInit, Renderer2 } from '@angular/core';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-pie-chart',
  templateUrl: './pie-chart.component.html',
  styleUrls: ['./pie-chart.component.scss'],
  standalone: false,
})
export class PieChartComponent implements OnInit {
  // Atributo para almacenar los datos del chart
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
    console.log('Ejecutar pie-chart');
    this.inicializarChart();
  }

  private inicializarChart() {
    // datos
    const data = {
      labels: this.categorias,
      datasets: [
        {
          label: 'Categorias hardcodeadas',
          data: [65, 59, 80, 81, 56, 55, 40],
          backgroundColor: [
            'rgb(255, 99, 132)',
            'rgb(75, 192, 192)',
            'rgb(255, 205, 86)',
            'rgb(201, 203, 207)',
            'rgb(54, 162, 235)',
            'rgba(28, 253, 8, 1)',
            'rgba(73, 4, 249, 1)'
          ],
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
      'contenedorpieChart'
    );

    // crear el canvas
    const canvas = this.renderer.createElement('canvas');
    this.renderer.setAttribute(canvas, 'id', 'pieChart');

    // meter el canvas en el div, y el dive en el html
    this.renderer.appendChild(div, canvas);
    this.renderer.appendChild(this.eleRef.nativeElement, div);

    // Crear la gráfica
    this.chart = new Chart(canvas, {
      type: 'pie',
      data: data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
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
