import { Component } from '@angular/core';

/**
 * Component showing a list of current promotions. Demonstrates the use of
 * ngFor to iterate promotions and ngClass to highlight featured items.
 */
@Component({
  selector: 'app-promotions',
  templateUrl: './promotions.component.html',
  styleUrls: ['./promotions.component.css']
})
export class PromotionsComponent {
  promotions = [
    { id: 1, title: 'Descuento del 20% en camisetas', featured: true },
    { id: 2, title: '2x1 en zapatos', featured: false },
    { id: 3, title: 'Envío gratis en compras superiores a $200.000', featured: false }
  ];
}