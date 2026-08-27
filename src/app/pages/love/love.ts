import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-love',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './love.html',
  styleUrl: './love.css'
})
export class Love {

  reasons = [
    {
      icon: '😊',
      title: 'Your Smile',
      text: 'Your smile can change my entire day.'
    },
    {
      icon: '❤️',
      title: 'Your Heart',
      text: 'Your kindness is one of the things I treasure most.'
    },
    {
      icon: '🌸',
      title: 'Your Presence',
      text: 'Even ordinary moments become special when you are there.'
    },
    {
      icon: '🤍',
      title: 'Your Understanding',
      text: 'You make me feel heard, understood and accepted.'
    },
    {
      icon: '😂',
      title: 'Your Laughter',
      text: 'Your happiness is one of my favourite sounds.'
    },
    {
      icon: '✨',
      title: 'Simply You',
      text: 'I love you not because of one thing, but because you are you.'
    }
  ];

}