import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-future',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './future.html',
  styleUrl: './future.css'
})
export class Future {

  dreams = [
    {
      icon: '☀️',
      title: 'Our Mornings',
      text: 'Waking up beside you and starting every day together.'
    },
    {
      icon: '🍳',
      title: 'Our Little Home',
      text: 'Cooking, talking, laughing and making our home beautiful.'
    },
    {
      icon: '🎬',
      title: 'Our Evenings',
      text: 'Movies, conversations and peaceful nights together.'
    },
    {
      icon: '🎉',
      title: 'Our Celebrations',
      text: 'Celebrating every little achievement as a team.'
    },
    {
      icon: '👴👵',
      title: 'Growing Old',
      text: 'Growing older while still holding each other’s hands.'
    }
  ];

}