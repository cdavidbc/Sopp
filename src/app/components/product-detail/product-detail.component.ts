import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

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
 * Component displaying the details for a single product.
 * It extracts the id from the route parameters and looks up the product
 * in a locally defined list. In a real-world application you would
 * fetch this data from a backend service.
 */
@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  product: Product | undefined;

  private products: Product[] = [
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

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? parseInt(idParam, 10) : NaN;
    this.product = this.products.find((p) => p.id === id);
  }
}