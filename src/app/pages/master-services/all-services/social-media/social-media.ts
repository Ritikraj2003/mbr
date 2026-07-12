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
  selector: 'app-social-media',
  templateUrl: './social-media.html',
  styleUrl: './social-media.scss',
  standalone: false
})
export class SocialMedia implements OnInit {
  serviceData: ServiceData = {
    id: 'social-media',
    hero: {
        title: 'Social Media Marketing',
        description: "Build your brand and engage with your audience across all major social platforms with precision and creativity.\n\nIn today's digital landscape, social media is where your customers live, interact, and make purchasing decisions. Partnering with MBR Digitech Solutions, the best social media marketing agency in Patna, Bihar, ensures your brand voice is heard loudly and clearly. We create engaging content that turns passive scrollers into loyal brand advocates.",
        image: 'assets/images/socialmarkating.png'
    },
    consultation: {
        title: 'Power of Social Media',
        description: 'Connect directly with your target audience where they spend most of their time. Engaging social media algorithms effectively turns followers into loyal, paying customers and boosts overall brand awareness.',
        bullets: [
            {
                title: 'Brand Awareness',
                subtitle: 'Increase your digital footprint',
                iconClass: 'las la-bullhorn'
            },
            {
                title: 'Inbound Traffic',
                subtitle: 'Drive users to your website',
                iconClass: 'las la-mouse-pointer'
            },
            {
                title: 'Customer Engagement',
                subtitle: 'Build meaningful relationships',
                iconClass: 'las la-comments'
            },
            {
                title: 'Cost-Effective',
                subtitle: 'High returns on ad spend',
                iconClass: 'las la-coins'
            }
        ]
    },
    cycleDiagram: {
        title: 'Social Platforms We Cover',
        description: 'From Instagram visual storytelling to B2B LinkedIn lead generation, we handle the entire spectrum of social media management.\nOffering top-tier social media marketing services, MBR Digitech Solutions crafts data-backed strategies, advising you on content calendars, viral trends, and highly targeted paid social campaigns (Meta Ads, LinkedIn Ads) that amplify your reach and drive measurable business growth.\nA robust social media presence is no longer optional; it is a critical pillar of customer service, brand loyalty, and sustained digital success.',
        image: 'assets/images/social_media_cycle.png'
    },
    pills: [
        'Instagram',
        'Meta Ads',
        'LinkedIn'
    ],
    roadmap: {
        title: 'Social Strategy Steps',
        steps: [
            {
                number: 1,
                title: 'Audience Profiling',
                description: 'Identifying your core demographic across platforms.',
                gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)'
            },
            {
                number: 2,
                title: 'Content Strategy',
                description: 'Planning a calendar of engaging, branded posts.',
                gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)'
            },
            {
                number: 3,
                title: 'Creative Development',
                description: 'Designing eye-catching graphics and video assets.',
                gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)'
            },
            {
                number: 4,
                title: 'Community Management',
                description: 'Engaging actively with followers and comments.',
                gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)'
            },
            {
                number: 5,
                title: 'Paid Social Campaigns',
                description: 'Boosting reach with highly targeted meta and linkedin ads.',
                gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)'
            },
            {
                number: 6,
                title: 'Performance Reporting',
                description: 'Analyzing engagement rates, follower growth, and conversions.',
                gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)'
            }
        ]
    }
};

  ngOnInit(): void {
    // Initialization logic here if needed
  }
}
