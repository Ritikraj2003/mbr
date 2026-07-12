import { Component, OnInit } from '@angular/core';

export interface ServiceData {
  id: string;
  hero: { title: string; description: string; image: string; };
  consultation: { title: string; description: string; bullets: { title: string; subtitle: string; iconClass: string }[]; };
  cycleDiagram: { title: string; description: string; image: string; };
  pills: string[];
  roadmap: { title: string; steps: { number: number; title: string; description: string; gradient: string; }[]; };
}

@Component({
  selector: 'app-google-ads',
  templateUrl: './google-ads.html',
  styleUrl: './google-ads.scss',
  standalone: false
})
export class GoogleAds implements OnInit {
  serviceData: ServiceData = {
    id: 'google-ads',
    hero: {
        title: 'Google Ads Services',
        description: 'Maximize your ROI with targeted Google Ads campaigns designed to bring high-quality traffic to your website.\n\nOur goal is to ensure your brand appears at the exact moment your potential customers are searching for your products or services. By choosing MBR Digitech Solutions, the best PPC advertising agency and certified Google Ads experts in Patna, Bihar, you are investing in data-driven advertising that guarantees immediate visibility, scalable growth, and the most efficient use of your marketing budget.',
        image: 'assets/images/ads.png'
    },
    consultation: {
        title: 'Why choose Google Ads?',
        description: 'Reach potential customers instantly as they search for your products and services on Google. A well-optimized Google Ads (PPC) strategy guarantees immediate visibility and higher conversion rates for your business.',
        bullets: [
            {
                title: 'Immediate Results',
                subtitle: 'Drive instant traffic',
                iconClass: 'las la-bolt'
            },
            {
                title: 'Targeted Advertising',
                subtitle: 'Reach the right audience',
                iconClass: 'las la-crosshairs'
            },
            {
                title: 'Cost Control',
                subtitle: 'Manage your budget effectively',
                iconClass: 'las la-wallet'
            },
            {
                title: 'Measurable ROI',
                subtitle: 'Track every conversion',
                iconClass: 'las la-chart-bar'
            }
        ]
    },
    cycleDiagram: {
        title: 'Our Google Ads Approach',
        description: 'We focus on minimizing your cost per acquisition while maximizing conversions through meticulous campaign structuring and data analysis.\nAs a leading online marketing company, MBR Digitech Solutions provides comprehensive Google Ads management and lead generation services, advising you on high-intent keywords, compelling ad copy, and targeted bidding strategies essential for dominating your local and global market.\nWhen properly executed, Google Ads not only drives immediate inbound leads but also perfectly complements your long-term organic SEO efforts for maximum digital real estate.',
        image: 'assets/images/google_ads_cycle.png'
    },
    pills: [
        'Search Ads',
        'Display Ads',
        'Shopping Campaigns'
    ],
    roadmap: {
        title: 'How we set up campaigns',
        steps: [
            {
                number: 1,
                title: 'Keyword Research',
                description: 'We identify high-intent keywords to target for maximum ROI.',
                gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)'
            },
            {
                number: 2,
                title: 'Ad Copywriting',
                description: 'Crafting compelling ad copies that drive clicks and conversions.',
                gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)'
            },
            {
                number: 3,
                title: 'Campaign Setup',
                description: 'Structuring ad groups, match types, and bidding strategies.',
                gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)'
            },
            {
                number: 4,
                title: 'Landing Page Optimization',
                description: 'Ensuring your landing pages are primed to convert the new traffic.',
                gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)'
            },
            {
                number: 5,
                title: 'A/B Testing',
                description: 'Testing variations to continuously improve ad performance.',
                gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)'
            },
            {
                number: 6,
                title: 'Tracking & Analytics',
                description: 'Monitoring cost-per-acquisition and adjusting campaigns for ROI.',
                gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)'
            }
        ]
    }
};

  ngOnInit(): void {
    // Initialization logic here if needed
  }
}
