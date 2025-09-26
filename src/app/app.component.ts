import { Component, signal } from '@angular/core';

/**
 * Root component of the clothing store application.
 *
 * This component hosts the header, router outlet (content) and footer.
 * It also defines a simple reactive signal to track the number of items
 * in the shopping cart. While other components don't actually add
 * items to the cart in this demo, the signal demonstrates how
 * Angular's signals can be used for interpolation.
 */
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'clothing-store-app';

  /**
   * Signal representing the number of items in the cart.
   * The signal API allows you to call cartCount() to read the value and
   * to update it via update() or set().
   */
  cartCount = signal(0);

  /**
   * Example method showing how the cart count could be updated.
   */
  incrementCart() {
    this.cartCount.update(count => count + 1);
  }
}