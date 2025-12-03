import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  stats = [
    { value: '1000+', label: 'Anime Titles' },
    { value: '50K+', label: 'Active Users' },
    { value: '100K+', label: 'Reviews' },
  ];

  teamMembers = [
    {
      name: 'Anime Enthusiast Team',
      role: 'Content Curators',
      description:
        'Passionate about bringing you the best anime recommendations',
    },
  ];
}
