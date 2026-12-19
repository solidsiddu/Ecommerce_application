import { Component } from '@angular/core';
import { Location } from '@angular/common';

interface FashionDeal {
  title: string;
  subtitle: string;
  offer: string;
  icon: string;
  theme: string;
}

interface FashionCategory {
  name: string;
  icon: string;
  tone: string;
}

@Component({
  selector: 'app-category-products',
  standalone: true,
  imports: [],
  templateUrl: './category-products.component.html',
  styleUrl: './category-products.component.css'
})
export class CategoryProductsComponent {
  readonly featuredDeals: FashionDeal[] = [
    {
      title: 'Jewellery sets',
      subtitle: 'Under ₹199',
      offer: 'Hurry, deals won’t wait!',
      icon: 'bi-gem',
      theme: 'jewellery'
    },
    {
      title: 'Hot fashion deals',
      subtitle: '60–90% off',
      offer: 'Serve your style',
      icon: 'bi-person-standing',
      theme: 'fashion'
    },
    {
      title: 'Running shoes',
      subtitle: 'Min. 50% off',
      offer: 'Fresh fits. Big savings.',
      icon: 'bi-person-walking',
      theme: 'shoes'
    }
  ];

  readonly fashionCategories: FashionCategory[] = [
    { name: 'New year store', icon: 'bi-stars', tone: 'peach' },
    { name: 'Jackets', icon: 'bi-person-standing', tone: 'blue' },
    { name: 'Shirts & tees', icon: 'bi-person-standing', tone: 'green' },
    { name: 'Sports shoes', icon: 'bi-person-walking', tone: 'gray' },
    { name: 'Watches', icon: 'bi-watch', tone: 'green' },
    { name: 'Jewellery', icon: 'bi-gem', tone: 'gold' },
    { name: 'Sarees', icon: 'bi-person-standing', tone: 'pink' },
    { name: 'Jeans & trousers', icon: 'bi-person-standing', tone: 'blue' },
    { name: 'Dresses', icon: 'bi-person-standing', tone: 'yellow' },
    { name: 'Kurti', icon: 'bi-person-standing', tone: 'orange' },
    { name: 'Athleisure', icon: 'bi-person-walking', tone: 'purple' },
    { name: 'Casual shoes', icon: 'bi-person-walking', tone: 'red' },
    { name: 'Trolley bags', icon: 'bi-suitcase', tone: 'cyan' },
    { name: 'Backpacks', icon: 'bi-backpack', tone: 'violet' },
    { name: 'Kurta pajama', icon: 'bi-person-standing', tone: 'sky' },
    { name: 'Kids clothing', icon: 'bi-stars', tone: 'cream' },
    { name: 'Suits & blazers', icon: 'bi-person-standing', tone: 'olive' },
    { name: 'Women shoes', icon: 'bi-person-walking', tone: 'gray' },
    { name: 'Nightwear', icon: 'bi-moon-stars', tone: 'navy' },
    { name: 'Handbags', icon: 'bi-handbag', tone: 'rose' },
    { name: 'Eyewear', icon: 'bi-eyeglasses', tone: 'teal' },
    { name: 'Smart watches', icon: 'bi-smartwatch', tone: 'black' }
  ];

  constructor(private location: Location) {}

  goBack(): void {
    this.location.back();
  }
}
