import { Component } from '@angular/core';

/**
 * Contact page component. Provides a simple form and thanks the user when
 * submitted. Uses two-way binding via ngModel to capture form input.
 */
@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  name = '';
  email = '';
  message = '';
  submitted = false;

  submitForm() {
    this.submitted = true;
  }
}