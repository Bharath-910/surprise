import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-letter',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './letter.html',
  styleUrl: './letter.css'
})
export class Letter {}