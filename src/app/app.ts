import { Component } from '@angular/core';
import { EmployeeTable } from './employee-table/employee-table';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EmployeeTable],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'employee-table-app';
}