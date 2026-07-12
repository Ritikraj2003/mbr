import { Component, OnInit, signal, OnDestroy } from '@angular/core';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  standalone: false
})
export class HomeComponent implements OnInit, OnDestroy {
  protected projects = [
    { name: 'Data Analytics', logo: 'DATA', color: '#5c190f', image: 'assets/images/portfolio/analytics.png' },
    { name: 'Social Strategy', logo: 'SOCIAL', color: '#a17b35', image: 'assets/images/portfolio/social.png' },
    { name: 'SEO Growth', logo: 'SEO', color: '#5c190f', image: 'assets/images/portfolio/seo.png' },
    { name: 'Modern Branding', logo: 'BRAND', color: '#a17b35', image: 'assets/images/portfolio/branding.png' },
    { name: 'E-commerce UI', logo: 'SHOP', color: '#5c190f', image: 'assets/images/portfolio/ecommerce.png' },
    { name: 'ROI Campaigns', logo: 'ADS', color: '#a17b35', image: 'assets/images/portfolio/ads.png' },
    { name: 'Tech Ecosystem', logo: 'DEV', color: '#5c190f', image: 'assets/images/portfolio/dev.png' },
    { name: 'Sales Funnels', logo: 'SALES', color: '#a17b35', image: 'assets/images/portfolio/strategy.png' }
  ];

  protected services = [
    { 
      title: 'Performance Marketing', 
      icon: '📈', 
      color: 'linear-gradient(135deg, #5c190f, #8d2e1f)', 
      desc: 'Drive measurable results and ROI through data-driven campaigns and strategic targeting across top platforms.',
      pattern: 'assets/images/pattern-growth.svg',
      link: '/services'
    },
    { 
      title: 'Search Engine Optimisation', 
      icon: '🔍', 
      color: 'linear-gradient(135deg, #a17b35, #c5a66a)', 
      desc: 'Rank higher on Google and attract organic traffic with our advanced white-hat SEO strategies and technical audits.',
      pattern: 'assets/images/pattern-seo.svg',
      link: '/services/seo'
    },
    { 
      title: 'Social Media Marketing', 
      icon: '📱', 
      color: 'linear-gradient(135deg, #3a100a, #5c190f)', 
      desc: 'Build a loyal community and boost engagement with creative social strategies tailored to your brand identity.',
      pattern: 'assets/images/pattern-social.svg',
      link: '/services/social-media'
    },
    { 
      title: 'Google Ads Marketing', 
      icon: '🎯', 
      color: 'linear-gradient(135deg, #c5a66a, #e0c283)', 
      desc: 'Maximize your reach with highly optimized Google Ads campaigns that convert searches into loyal customers.',
      pattern: 'assets/images/pattern-google.svg',
      link: '/services/google-ads'
    },
    { 
      title: 'Website Design', 
      icon: '🎨', 
      color: 'linear-gradient(135deg, #5c190f, #a17b35)', 
      desc: 'Stunning, responsive designs that prioritize user experience and modern aesthetics for an impactful first impression.',
      pattern: 'assets/images/pattern-design.svg',
      link: '/services/website-development'
    },
    { 
      title: 'Website Design & Development', 
      icon: '💻', 
      color: 'linear-gradient(135deg, #a17b35, #5c190f)', 
      desc: 'End-to-end development solutions that are scalable, secure, and built using the latest web technologies.',
      pattern: 'assets/images/pattern-dev.svg',
      link: '/services/website-development'
    },
    { 
      title: 'Online Reputation Management', 
      icon: '🛡️', 
      color: 'linear-gradient(135deg, #8d2e1f, #5c190f)', 
      desc: 'Monitor and enhance your brand image across the web to build trust and credibility with your audience.',
      pattern: 'assets/images/pattern-orm.svg',
      link: '/services'
    },
    { 
      title: 'Influencer Marketing', 
      icon: '🤩', 
      color: 'linear-gradient(135deg, #e0c283, #a17b35)', 
      desc: 'Connect with industry influencers to amplify your message and tap into highly engaged niche audiences.',
      pattern: 'assets/images/pattern-influence.svg',
      link: '/services'
    },
    { 
      title: 'Branding', 
      icon: '✨', 
      color: 'linear-gradient(135deg, #5c190f, #3a100a)', 
      desc: 'Craft a unique identity that resonates with your core values and sets you apart from the competition.',
      pattern: 'assets/images/pattern-brand.svg',
      link: '/services'
    }
  ];

  protected workProcess = [
    { 
      id: 1, 
      title: 'Planning', 
      color: 'linear-gradient(135deg, #5c190f, #8d2e1f)', 
      desc: 'The first step in any successful digital marketing campaign is planning. This includes research into your target audience, your competitors, and your overall goals.'
    },
    { 
      id: 2, 
      title: 'Strategy', 
      color: 'linear-gradient(135deg, #a17b35, #c5a66a)', 
      desc: "This is where we'll determine approaches to reach your target audience and accomplish your objectives. It's crucial to choose the right digital marketing channels for your company."
    },
    { 
      id: 3, 
      title: 'Execution', 
      color: 'linear-gradient(135deg, #5c190f, #3a100a)', 
      desc: 'This is where the rubber meets the road! We will start implementing your digital marketing plan for running creative campaigns, and many more.'
    },
    { 
      id: 4, 
      title: 'Tracking and Analysis', 
      color: 'linear-gradient(135deg, #c5a66a, #e0c283)', 
      desc: 'Analysing and keeping tabs on outcomes is crucial. We will assess what\'s working and what\'s not and make modifications to enhance your performance.'
    },
    { 
      id: 5, 
      title: 'Refinement', 
      color: 'linear-gradient(135deg, #8d2e1f, #5c190f)', 
      desc: 'After analysing your outcomes, we adjust your digital marketing plan. This may include updating your website, social media, digital advertising, or other strategies.'
    },
    { 
      id: 6, 
      title: 'Repeat', 
      color: 'linear-gradient(135deg, #e0c283, #a17b35)', 
      desc: 'Once we\'ve refined your business strategy and achieved your desired results, we can further restart the procedure to get even refined outcomes down the road.'
    }
  ];

  protected testimonials: any[] = [];

  constructor(public apiService: ApiService) {}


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

  // Testimonial Slider State
  protected activeTestimonialIndex = 0;
  private testimonialIntervalId: any;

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
    this.fetchTestimonials();
  }

  fetchTestimonials() {
    this.apiService.getActiveFeedbacks().subscribe({
      next: (res: any) => {
        if (res.success && res.data) {
          this.testimonials = res.data;
          if (this.testimonials.length > 0) {
            this.startTestimonialRotation();
          }
        }
      },
      error: (err: any) => {
        console.error('Error fetching testimonials', err);
      }
    });
  }

  ngOnDestroy() {
    if (this.serviceIntervalId) clearInterval(this.serviceIntervalId);
    if (this.carouselIntervalId) clearInterval(this.carouselIntervalId);
    if (this.testimonialIntervalId) clearInterval(this.testimonialIntervalId);
  }

  private startTestimonialRotation() {
    this.testimonialIntervalId = setInterval(() => {
      if (this.testimonials.length > 0) {
        this.activeTestimonialIndex = (this.activeTestimonialIndex + 1) % this.testimonials.length;
      }
    }, 5000);
  }

  protected setTestimonial(index: number) {
    this.activeTestimonialIndex = index;
    // Reset interval when user manually clicks
    if (this.testimonialIntervalId) {
      clearInterval(this.testimonialIntervalId);
      this.startTestimonialRotation();
    }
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
    this.activeIndex = (this.projects.length - Math.round(normalizedRotation / 45)) % this.projects.length;
  }

  private getClientX(event: MouseEvent | TouchEvent): number {
    return 'touches' in event ? (event as TouchEvent).touches[0].clientX : (event as MouseEvent).clientX;
  }

  protected getOffset(i: number): number {
    let offset = i - (this.activeIndex % this.projects.length);
    if (offset > this.projects.length / 2) offset -= this.projects.length;
    if (offset < -this.projects.length / 2) offset += this.projects.length;
    return offset;
  }

  private startCarouselRotation() {
    this.carouselIntervalId = setInterval(() => {
      if (!this.isDragging) {
        this.currentRotation -= 45; // Snap every 1s (360/8)
        this.updateActiveIndex();
      }
    }, 1000);
  }

  protected handleImageError(event: any) {
    event.target.src = 'assets/images/hero-woman.png';
  }
}
