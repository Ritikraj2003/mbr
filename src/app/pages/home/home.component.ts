import { Component, OnInit, signal, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  standalone: false
})
export class HomeComponent implements OnInit, OnDestroy {
  protected projects = [
    { name: 'RDI', logo: '✂️', stats: '70% Increase in Footfalls', statsLabel: 'Brand Awareness' },
    { name: 'redBus', logo: '🚌', stats: '65% Cost Optimization', statsLabel: 'Design Efficiency' },
    { name: 'SOBHA', logo: '🏢', stats: '85% Sales Growth', statsLabel: 'Customer Retention' },
    { name: 'TONI&GUY', logo: '✂️', stats: '75% Increase in Leads', statsLabel: 'Marketing ROI' },
    { name: 'RAXA', logo: '🛡️', stats: '90% Security Coverage', statsLabel: 'Incident Reduction' },
    { name: 'LOGOPE', logo: '🎨', stats: '50% Faster Branding', statsLabel: 'Design Speed' }
  ];

  private servicesArr = [
    'Digital Marketing',
    'SEO Services',
    'Website Development',
    'Software Development',
    'Lead Generation'
  ];

  // Header Rotation State
  protected currentService = signal(this.servicesArr[0]);
  protected showService = signal(true);
  private serviceIndex = 0;
  private serviceIntervalId: any;

  // Carousel Interaction State (Back to Rotation for Deep Curve)
  protected currentRotation = 0; // Degrees
  protected activeIndex = 0;
  private isDragging = false;
  private startX = 0;
  private startRotation = 0;
  private carouselIntervalId: any;

  ngOnInit() {
    this.startHeaderRotation();
    this.startCarouselRotation();
  }

  ngOnDestroy() {
    if (this.serviceIntervalId) clearInterval(this.serviceIntervalId);
    if (this.carouselIntervalId) clearInterval(this.carouselIntervalId);
  }

  private startHeaderRotation() {
    this.serviceIntervalId = setInterval(() => {
      this.showService.set(false);
      setTimeout(() => {
        this.serviceIndex = (this.serviceIndex + 1) % this.servicesArr.length;
        this.currentService.set(this.servicesArr[this.serviceIndex]);
        this.showService.set(true);
      }, 100);
    }, 4000);
  }

  // --- Carousel Dragging Logic ---
  onDragStart(event: MouseEvent | TouchEvent) {
    this.isDragging = true;
    this.startX = this.getClientX(event);
    this.startRotation = this.currentRotation;
    if (this.carouselIntervalId) clearInterval(this.carouselIntervalId);
  }

  onDragMove(event: MouseEvent | TouchEvent) {
    if (!this.isDragging) return;
    const deltaX = this.getClientX(event) - this.startX;
    this.currentRotation = this.startRotation + (deltaX * 0.2); // Sensitivity
    this.updateActiveIndex();
  }

  onDragEnd() {
    if (!this.isDragging) return;
    this.isDragging = false;
    this.startCarouselRotation();
  }

  private updateActiveIndex() {
    const normalizedRotation = ((this.currentRotation % 360) + 360) % 360;
    this.activeIndex = (this.projects.length - Math.round(normalizedRotation / 60)) % this.projects.length;
  }

  private getClientX(event: MouseEvent | TouchEvent): number {
    return 'touches' in event ? (event as TouchEvent).touches[0].clientX : (event as MouseEvent).clientX;
  }

  private startCarouselRotation() {
    this.carouselIntervalId = setInterval(() => {
      if (!this.isDragging) {
        this.currentRotation -= 0.15; // Slow infinite rotation
        this.updateActiveIndex();
      }
    }, 50);
  }
}
