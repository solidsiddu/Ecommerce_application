import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent {
  activeCategory = 'For You';

  constructor(private router: Router) {}

  selectCategory(category: string): void {
    if (category === 'For You') {
      void this.router.navigateByUrl('/for-you');
      return;
    }
    if (category === 'Fashion') {
      void this.router.navigateByUrl('/fashion');
      return;
    }
    if (category === 'Mobiles') {
      void this.router.navigateByUrl('/mobile');
      return;
    }
    this.activeCategory = category;
  }
}
