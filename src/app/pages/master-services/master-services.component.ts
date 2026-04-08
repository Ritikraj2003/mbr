import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

export interface ServiceData {
  id: string;
  hero: {
    title: string;
    description: string;
    image: string;
  };
  consultation: {
    title: string;
    description: string;
    bullets: { title: string; subtitle: string; iconClass: string }[];
  };
  cycleDiagram: {
    title: string;
    description: string;
    image: string;
  };
  pills: string[];
  roadmap: {
    title: string;
    steps: {
      number: number;
      title: string;
      description: string;
      gradient: string;
    }[];
  };
}

@Component({
  selector: 'app-master-services',
  templateUrl: './master-services.component.html',
  styleUrl: './master-services.component.scss',
  standalone: false
})
export class MasterServicesComponent implements OnInit {
  serviceData!: ServiceData;
  
  servicesConfig: { [key: string]: ServiceData } = {
    seo: {
      id: 'seo',
      hero: {
        title: 'SEO Services',
        description: 'Relevant information from a fully furnished source makes it all handy.\n\nThe goal is to have your site appear on the first page of Google for the keywords most often used by your target demographic. By selecting Digital Corsel, the best SEO company in Bangalore, as your SEO services provider, you\'ll be making the greatest possible decision for your website\'s visibility online.',
        image: 'assets/images/seo_hero.png'
      },
      consultation: {
        title: 'What does SEO do to your business?',
        description: '"Good SEO work only gets better over time. It\'s only search engine tricks that need to keep changing when the ranking algorithms change."',
        bullets: [
          { title: 'Website Traffic', subtitle: '', iconClass: 'las la-window-maximize' },
          { title: 'Visibility & Rankings', subtitle: '', iconClass: 'las la-layer-group' },
          { title: 'User Engagement', subtitle: '', iconClass: 'las la-users' },
          { title: 'Content quality', subtitle: '', iconClass: 'las la-file-alt' }
        ]
      },
      cycleDiagram: {
        title: 'Need for SEO in your Business',
        description: 'Since most search engines only show the first 10 results, page rank is very important. It\'s likely that we\'ll lose out on chances if your content isn\'t visible until the third or fourth page.\nDigital Corsel, which offers the finest SEO services in Bangalore, can advise you on keyword integration, related search terms, and adaptable content ideas, all of which are vital to achieving your company goals via the use of optimal SEO techniques.\nWhen asked why SEO is beneficial for businesses, the response is that it helps bring in new consumers while also allowing existing customers to become more engaged in your brand over time.',
        image: 'assets/images/seo_cycle.png'
      },
      pills: [
        'Content Optimisation',
        'Keyword Optimisation',
        'Local SEO',
        'Technical SEO',
        'Link Building',
        'Global SEO'
      ],
      roadmap: {
        title: "We Solve Clients' Projects In A Simple & Efficient Way",
        steps: [
          {
            number: 1,
            title: 'Technical website evaluation',
            description: 'If you update your website content frequently, you\'ll never see it succeed. Experts in search engine optimization will employ only those methods and keywords that will really help your site rank higher.',
            gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)'
          },
          {
            number: 2,
            title: 'Analyzing keyword and content',
            description: 'A keyword is the most important part of search engine optimization. The key to success is cracking the secret of determining which keywords will bring the most traffic.',
            gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)'
          },
          {
            number: 3,
            title: 'Content development',
            description: 'By implementing great ideas and technology, we can make you the best in the market. We produce differentiated go-to-market processes for your business.',
            gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)'
          },
          {
            number: 4,
            title: 'Content Implementation',
            description: 'Successful websites often have strong content implementation. Consistent with SEO best practices, we\'ve implemented the material with care to boost the site\'s visibility.',
            gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)'
          },
          {
            number: 5,
            title: 'Social Engagement',
            description: 'In the actively changing world, it is difficult to retain customers, but our SEO expert will do it for you. Presence in social media is very much essential these days.',
            gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)'
          },
          {
            number: 6,
            title: 'Following up and report analysis',
            description: 'After publishing the material, a report is created using the rankings of the website, social signals, analytics, and the outcomes of an SEO campaign as references.',
            gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)'
          }
        ]
      }
    },
    'google-ads': {
      id: 'google-ads',
      hero: {
        title: 'Google Ads Services',
        description: 'Maximize your ROI with targeted Google Ads campaigns designed to bring high-quality traffic to your website.',
        image: 'assets/images/google_ads_hero.png'
      },
      consultation: {
        title: 'Why choose Google Ads?',
        description: 'Reach customers instantly as they search for your products and services.',
        bullets: [
          { title: 'Immediate Results', subtitle: '', iconClass: 'las la-bolt' },
          { title: 'Targeted Advertising', subtitle: '', iconClass: 'las la-crosshairs' }
        ]
      },
      cycleDiagram: {
        title: 'Our Google Ads Approach',
        description: 'We focus on minimizing your cost per acquisition while maximizing conversions.',
        image: 'assets/images/google_ads_cycle.png'
      },
      pills: ['Search Ads', 'Display Ads', 'Shopping Campaigns'],
      roadmap: {
        title: 'How we set up campaigns',
        steps: [
          { number: 1, title: 'Keyword Research', description: 'We identify high-intent keywords to target for maximum ROI.', gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)' },
          { number: 2, title: 'Ad Copywriting', description: 'Crafting compelling ad copies that drive clicks and conversions.', gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)' },
          { number: 3, title: 'Campaign Setup', description: 'Structuring ad groups, match types, and bidding strategies.', gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)' },
          { number: 4, title: 'Landing Page Optimization', description: 'Ensuring your landing pages are primed to convert the new traffic.', gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)' },
          { number: 5, title: 'A/B Testing', description: 'Testing variations to continuously improve ad performance.', gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)' },
          { number: 6, title: 'Tracking & Analytics', description: 'Monitoring cost-per-acquisition and adjusting campaigns for ROI.', gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)' }
        ]
      }
    },
    'social-media': {
      id: 'social-media',
      hero: {
        title: 'Social Media Marketing',
        description: 'Build your brand and engage with your audience across all major social platforms.',
        image: 'assets/images/social_media_hero.png'
      },
      consultation: {
        title: 'Power of Social Media',
        description: 'Connect directly with your target audience where they spend their time.',
        bullets: [
          { title: 'Brand Awareness', subtitle: '', iconClass: 'las la-bullhorn' }
        ]
      },
      cycleDiagram: {
        title: 'Social Platforms We Cover',
        description: 'From Instagram to LinkedIn, we handle it all.',
        image: 'assets/images/social_media_cycle.png'
      },
      pills: ['Instagram', 'Meta Ads', 'LinkedIn'],
      roadmap: {
        title: 'Social Strategy Steps',
        steps: [
          { number: 1, title: 'Audience Profiling', description: 'Identifying your core demographic across platforms.', gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)' },
          { number: 2, title: 'Content Strategy', description: 'Planning a calendar of engaging, branded posts.', gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)' },
          { number: 3, title: 'Creative Development', description: 'Designing eye-catching graphics and video assets.', gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)' },
          { number: 4, title: 'Community Management', description: 'Engaging actively with followers and comments.', gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)' },
          { number: 5, title: 'Paid Social Campaigns', description: 'Boosting reach with highly targeted meta and linkedin ads.', gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)' },
          { number: 6, title: 'Performance Reporting', description: 'Analyzing engagement rates, follower growth, and conversions.', gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)' }
        ]
      }
    },
    'website-development': {
      id: 'website-development',
      hero: {
        title: 'Website Development',
        description: 'Custom, high-performance websites built to scale and convert.',
        image: 'assets/images/web_dev_hero.png'
      },
      consultation: {
        title: 'Why invest in custom web dev?',
        description: 'Your website is your 24/7 salesperson.',
        bullets: [
          { title: 'Scalability', subtitle: '', iconClass: 'las la-chart-line' }
        ]
        },
      cycleDiagram: {
        title: 'Technologies We Use',
        description: 'We utilize modern tech stacks for maximum performance.',
        image: 'assets/images/web_dev_cycle.png'
      },
      pills: ['Frontend', 'Backend', 'Full Stack'],
      roadmap: {
        title: 'Development Lifecycle',
        steps: [
          { number: 1, title: 'Planning & UI/UX', description: 'Mapping out user journeys and wireframing the design.', gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)' },
          { number: 2, title: 'Asset Gathering', description: 'Collecting brand guidelines, imagery, and written content.', gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)' },
          { number: 3, title: 'Frontend Development', description: 'Building responsive layouts with modern frameworks.', gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)' },
          { number: 4, title: 'Backend Integration', description: 'Setting up databases, APIs, and CMS platforms.', gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)' },
          { number: 5, title: 'Testing & QA', description: 'Ensuring cross-browser compatibility and resolving bugs.', gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)' },
          { number: 6, title: 'Launch & Maintenance', description: 'Deploying the site and providing ongoing support.', gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)' }
        ]
      }
    }
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id') || 'seo'; // Default to seo if no id
      this.serviceData = this.servicesConfig[id] || this.servicesConfig['seo'];
    });
  }
}
