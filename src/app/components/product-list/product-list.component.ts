import { Component } from '@angular/core';

/**
 * Interface representing a product in the store.
 */
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  sale?: boolean;
  stock: number;
}

/**
 * Component that lists all available products. Demonstrates ngFor,
 * conditional rendering via ngIf, and dynamic styling via ngClass and ngStyle.
 */
@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {
  /**
   * Array of sample products. In a real application this data might come
   * from a backend API, but here we hard-code a few entries.
   */
  products: Product[] = [
    {
      id: 1,
      name: 'Camiseta Azul',
      price: 25000,
      category: 'Camisetas',
      image: 'assets/images/tshirt.png',
      sale: true,
      stock: 10
    },
    {
      id: 2,
      name: 'Pantalón Negro',
      price: 40000,
      category: 'Pantalones',
      image: 'assets/images/pants.png',
      stock: 5
    },
    {
      id: 3,
      name: 'Zapatos Deportivos',
      price: 60000,
      category: 'Zapatos',
      image: 'assets/images/shoe.png',
      sale: true,
      stock: 0
    }
  ];
}