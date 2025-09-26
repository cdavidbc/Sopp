import { Component } from '@angular/core';

/**
 * Footer component displayed at the bottom of every page.
 * Shows the current year and a simple copyright notice.
 */
@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  year: number = new Date().getFullYear();
}