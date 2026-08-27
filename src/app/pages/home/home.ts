import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit, OnDestroy {

  days = 0;
  hours = 0;
  minutes = 0;
  seconds = 0;

  private timer?: ReturnType<typeof setInterval>;

  ngOnInit(): void {

    this.updateCountdown();

    this.timer = setInterval(() => {
      this.updateCountdown();
    }, 1000);

  }

  ngOnDestroy(): void {

    if (this.timer) {
      clearInterval(this.timer);
    }

  }

  updateCountdown(): void {

    const now = new Date();

    let birthday = new Date(
      now.getFullYear(),
      7,
      28,
      0,
      0,
      0
    );

    if (birthday.getTime() <= now.getTime()) {

      birthday = new Date(
        now.getFullYear() + 1,
        7,
        28,
        0,
        0,
        0
      );

    }

    const difference =
      birthday.getTime() - now.getTime();

    this.days = Math.floor(
      difference / (1000 * 60 * 60 * 24)
    );

    this.hours = Math.floor(
      difference / (1000 * 60 * 60)
    ) % 24;

    this.minutes = Math.floor(
      difference / (1000 * 60)
    ) % 60;

    this.seconds = Math.floor(
      difference / 1000
    ) % 60;

  }

}