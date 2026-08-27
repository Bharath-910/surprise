import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-birthday',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './birthday.html',
  styleUrl: './birthday.css'
})
export class Birthday {

  showMessage = false;

  openGift(): void {
    this.showMessage = true;
  }

}