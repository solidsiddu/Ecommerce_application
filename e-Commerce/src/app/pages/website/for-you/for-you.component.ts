import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-for-you',
  standalone: true,
  imports: [],
  templateUrl: './for-you.component.html',
  styleUrl: './for-you.component.css'
})
export class ForYouComponent {
  readonly pageTitle: string;

  constructor(
    private location: Location,
    route: ActivatedRoute
  ) {
    const routeTitle = route.snapshot.data['title'];
    this.pageTitle = typeof routeTitle === 'string' ? routeTitle : 'For You';
  }

  goBack(): void {
    this.location.back();
  }
}
