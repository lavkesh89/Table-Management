import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-table.html',
  styleUrls: ['./employee-table.css']
})
export class EmployeeTable {

  employees = [
    {
      employeeId: 'E101',
      employeeName: 'Lavkesh Prasad',
      department: 'IT',
      designation: 'Backend Developer',
      email: 'lavkesh@example.com',
      contactNumber: '9876543210'
    },
    {
      employeeId: 'E102',
      employeeName: 'Rahul Sharma',
      department: 'Finance',
      designation: 'Analyst',
      email: 'rahul@example.com',
      contactNumber: '9123456780'
    },
    {
      employeeId: 'E103',
      employeeName: 'Sneha Gupta',
      department: 'HR',
      designation: 'HR Manager',
      email: 'sneha@example.com',
      contactNumber: '9988776655'
    },
    {
      employeeId: 'E104',
      employeeName: 'Sneha Agarwal',
      department: 'development',
      designation: 'java developer',
      email: 'sneha.a@example.com',
      contactNumber: '9888776655'
    }
  ];

}