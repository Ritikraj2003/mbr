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
  selector: 'app-seo',
  templateUrl: './seo.html',
  styleUrl: './seo.scss',
  standalone: false
})
export class Seo implements OnInit {
  serviceData: ServiceData = {
    id: "seo",
    hero: {
        title: "SEO Services",
        description: "Relevant information from a fully furnished source makes it all handy.\n\nThe goal is to have your site appear on the first page of Google for the exact keywords most often used by your target demographic. By selecting MBR Digitech Solutions, recognized as the best digital marketing agency in Patna, Bihar, and a top SEO company, you'll be making the greatest possible decision for your website's online visibility and organic growth.",
        image: "assets/images/seo_hero.png"
    },
    consultation: {
        title: "What does SEO do to your business?",
        description: "\"Good SEO work only gets better over time. It's only search engine tricks that need to keep changing when the ranking algorithms change.\"",
        bullets: [
            { title: "Website Traffic", subtitle: "", iconClass: "las la-window-maximize" },
            { title: "Visibility & Rankings", subtitle: "", iconClass: "las la-layer-group" },
            { title: "User Engagement", subtitle: "", iconClass: "las la-users" },
            { title: "Content quality", subtitle: "", iconClass: "las la-file-alt" }
        ]
    },
    cycleDiagram: {
        title: "Need for SEO in your Business",
        description: "Since most search engines only show the first 10 results, page rank is very important. It's likely that you'll lose out on valuable leads if your content isn't visible until the third or fourth page.\nMBR Digitech Solutions, providing affordable local SEO services and advanced e-commerce SEO in Patna, can advise you on keyword integration, related search terms, and adaptable content ideas. These are vital to achieving your company goals via the use of optimal SEO techniques.\nWhen asked why SEO is beneficial for businesses, the response is that it acts as a long-term lead generation service, bringing in new consumers while allowing existing customers to become more engaged in your brand over time.",
        image: "assets/images/seo_cycle.png"
    },
    pills: [
        "Content Optimisation",
        "Keyword Optimisation",
        "Local SEO",
        "Technical SEO",
        "Link Building",
        "Global SEO"
    ],
    roadmap: {
        title: "We Solve Clients' Projects In A Simple & Efficient Way",
        steps: [
            {
                number: 1,
                title: "Technical website evaluation",
                description: "If you update your website content frequently, you'll never see it succeed. Experts in search engine optimization will employ only those methods and keywords that will really help your site rank higher.",
                gradient: "linear-gradient(135deg, #5c190f 0%, #8c2617 100%)"
            },
            {
                number: 2,
                title: "Analyzing keyword and content",
                description: "A keyword is the most important part of search engine optimization. The key to success is cracking the secret of determining which keywords will bring the most traffic.",
                gradient: "linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)"
            },
            {
                number: 3,
                title: "Content development",
                description: "By implementing great ideas and technology, we can make you the best in the market. We produce differentiated go-to-market processes for your business.",
                gradient: "linear-gradient(135deg, #5c190f 0%, #8c2617 100%)"
            },
            {
                number: 4,
                title: "Content Implementation",
                description: "Successful websites often have strong content implementation. Consistent with SEO best practices, we've implemented the material with care to boost the site's visibility.",
                gradient: "linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)"
            },
            {
                number: 5,
                title: "Social Engagement",
                description: "In the actively changing world, it is difficult to retain customers, but our SEO expert will do it for you. Presence in social media is very much essential these days.",
                gradient: "linear-gradient(135deg, #5c190f 0%, #8c2617 100%)"
            },
            {
                number: 6,
                title: "Following up and report analysis",
                description: "After publishing the material, a report is created using the rankings of the website, social signals, analytics, and the outcomes of an SEO campaign as references.",
                gradient: "linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)"
            }
        ]
    }
  };

  ngOnInit(): void {
    // Initialization logic here if needed
  }
}
