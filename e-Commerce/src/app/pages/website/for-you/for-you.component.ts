import { Component } from '@angular/core';
import { Location } from '@angular/common';

@Component({
  selector: 'app-for-you',
  standalone: true,
  imports: [],
  templateUrl: './for-you.component.html',
  styleUrl: './for-you.component.css'
})
export class ForYouComponent {
  constructor(private location: Location) {}

  goBack(): void {
    this.location.back();
  }
}
