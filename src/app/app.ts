import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  menuOpen = false;
  musicPlaying = false;

  closeMenu(): void {
    this.menuOpen = false;
  }

  toggleMusic(): void {
    const audio = document.getElementById('loveSong') as HTMLAudioElement | null;

    if (!audio) {
      return;
    }

    if (audio.paused) {
      audio.play()
        .then(() => {
          this.musicPlaying = true;
        })
        .catch(() => {
          this.musicPlaying = false;
        });
    } else {
      audio.pause();
      this.musicPlaying = false;
    }
  }
}