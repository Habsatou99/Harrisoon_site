import { Component } from '@angular/core';
import { ApexOptions } from 'ng-apexcharts';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
   chartOptions: ApexOptions = {
    chart: {
      type: 'line'
    },
    series: [
      {
        name: "Sales",
        data: [10, 20, 30, 40, 50]
      }
    ],
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May']
    }
  };

}
