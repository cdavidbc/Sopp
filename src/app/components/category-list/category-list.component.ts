import { Component } from '@angular/core';

/**
 * Component that lists product categories. Each category displays an image and
 * uses ngSwitch to present a description based on the category name.
 */
@Component({
  selector: 'app-category-list',
  templateUrl: './category-list.component.html',
  styleUrls: ['./category-list.component.css']
})
export class CategoryListComponent {
  /**
   * List of available categories. Each entry contains an id, name and image
   * reference. The images live under the assets/images folder.
   */
  categories = [
    { id: 1, name: 'Camisetas', image: 'assets/images/tshirt.png' },
    { id: 2, name: 'Pantalones', image: 'assets/images/pants.png' },
    { id: 3, name: 'Zapatos', image: 'assets/images/shoe.png' }
  ];
}