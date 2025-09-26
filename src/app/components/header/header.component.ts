import { Component, Input } from '@angular/core';

/**
 * Header component displaying navigation links and the current cart count.
 */
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  /**
   * Number of items in the cart. Passed in from the root component.
   */
  @Input() cartCount = 0;
}