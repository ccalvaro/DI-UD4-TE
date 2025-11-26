import { Component, Input, OnInit } from '@angular/core';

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

  // Objeto apiData
  

  constructor() { }

  ngOnInit() {}

}
