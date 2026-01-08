import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoComplete } from 'primeng/autocomplete';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DatePicker } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { RatingModule } from 'primeng/rating';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
interface Product {
  name: string;
  price: number;
  category: string;
  status: string;
}

@Component({
  selector: 'app-test-com',
    imports: [
    CommonModule,
    CardModule,
    ButtonModule,
    AvatarModule,
    RatingModule,
    TableModule,
    TagModule,
    InputTextModule,
    FormsModule
  ],
  templateUrl: './test-com.html',
  styleUrl: './test-com.scss'
})
export class TestCom {
  products: Product[] = [
    { name: 'Product A', price: 299.99, category: 'Electronics', status: 'In Stock' },
    { name: 'Product B', price: 149.50, category: 'Clothing', status: 'Low Stock' },
    { name: 'Product C', price: 599.00, category: 'Home', status: 'Out of Stock' },
    { name: 'Product D', price: 89.99, category: 'Books', status: 'In Stock' },
    { name: 'Product E', price: 249.99, category: 'Electronics', status: 'In Stock' },
    { name: 'Product F', price: 179.00, category: 'Sports', status: 'Low Stock' },
    { name: 'Product G', price: 399.99, category: 'Furniture', status: 'In Stock' }
  ];

  getSeverity(status: string): string {
    switch (status) {
      case 'In Stock':
        return 'success';
      case 'Low Stock':
        return 'warning';
      case 'Out of Stock':
        return 'danger';
      default:
        return 'info';
    }
  }


}
