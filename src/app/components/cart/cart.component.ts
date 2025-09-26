import { Component } from '@angular/core';
import { signal } from '@angular/core';

interface CartItem {
  id: number;
  name: string;
  quantity: number;
}

/**
 * Shopping cart component. Uses Angular signals to manage the list of items
 * in the cart and demonstrate reactive interpolation. A dummy button adds
 * a test item to show how the signal updates the UI automatically.
 */
@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  /**
   * A signal containing the current items in the cart.
   */
  cartItems = signal<CartItem[]>([]);

  /**
   * Computes the total number of items across all entries in the cart.
   */
  get totalItems(): number {
    return this.cartItems().reduce((total, item) => total + item.quantity, 0);
  }

  /**
   * Adds a dummy item to the cart. Demonstrates the use of signal.update().
   */
  addDummyItem(): void {
    const newItem: CartItem = { id: Date.now(), name: 'Producto de prueba', quantity: 1 };
    this.cartItems.update(items => [...items, newItem]);
  }
}