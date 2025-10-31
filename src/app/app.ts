import { Component, ViewChild } from '@angular/core';
import { 
  IgxCategoryXAxisComponent,
  IgxDataChartComponent,
  IgxNumericYAxisComponent,
  IgxDataChartCoreModule,
  IgxCategoryXAxisModule,
  IgxNumericYAxisModule,
  IgxColumnSeriesComponent,
  IgxDataChartCategoryModule,
  IgxDataChartInteractivityModule,
  IgxValueOverlayModule,
} from "igniteui-angular-charts";

@Component({
  selector: 'app-root',
  imports: [
    IgxDataChartCoreModule,
    IgxCategoryXAxisModule,
    IgxNumericYAxisModule,
    IgxDataChartCategoryModule,
    IgxDataChartInteractivityModule,
    IgxValueOverlayModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  public data: any[];
  public gradientBrush = "linear-gradient(180deg, rgba(2,0,36,1) 0%, rgba(9,9,121,1) 35%, rgba(0,212,255,1) 100%)";
                 
  @ViewChild("chart", { static: true })
  public chart: IgxDataChartComponent;

  constructor() {
    this.data = [
      { label: "Item A", value1: 35 },
      { label: "Item B", value1: 40 },
      { label: "Item C", value1: 88 },
      { label: "Item D", value1: 60 },
      { label: "Item E", value1: 15 },
      { label: "Item F", value1: 100 },
      { label: "Item G", value1: 22 },
      { label: "Item H", value1: 10 },
      { label: "Item I", value1: 9 },
      { label: "Item J", value1: 56 },
      { label: "Item K", value1: 31 },
    ];
  }
}
