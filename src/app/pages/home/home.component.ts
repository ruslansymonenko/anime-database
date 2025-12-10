import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '../../components/button/button.component';

@Component({
  selector: 'app-home',
  imports: [RouterLink, CommonModule, ButtonComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  features = [
    {
      title: 'Extensive Database',
      description:
        'Access information about thousands of anime series and movies',
      icon: '📚',
    },
    {
      title: 'Ratings & Reviews',
      description: 'See ratings and read reviews from the anime community',
      icon: '⭐',
    },
    {
      title: 'Stay Updated',
      description: 'Keep track of ongoing series and upcoming releases',
      icon: '🔔',
    },
  ];
}
