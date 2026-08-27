import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-promises',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './promises.html',
  styleUrl: './promises.css'
})
export class Promises {

  promises = [
    'I will stand beside you during difficult days.',
    'I will celebrate every success with you.',
    'I will never stop making you smile.',
    'I will always choose us.',
    'I will protect your heart.',
    'I will support your dreams.',
    'I will grow with you.',
    'I will love you through every chapter of life.'
  ];

}