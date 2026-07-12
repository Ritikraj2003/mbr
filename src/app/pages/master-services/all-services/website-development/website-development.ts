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
    selector: 'app-website-development',
    templateUrl: './website-development.html',
    styleUrl: './website-development.scss',
    standalone: false
})
export class WebsiteDevelopment implements OnInit {
    serviceData: ServiceData = {
        id: 'website-development',
        hero: {
            title: 'Website Development',
            description: 'Custom, high-performance websites built to scale and convert your visitors into dedicated customers.\n\nYour website is the digital face of your business and often the first touchpoint for potential clients. By selecting MBR Digitech Solutions, the best web development company in Patna, Bihar, you guarantee a digital storefront that is not only visually stunning but technically superior, mobile-responsive, and optimized for maximum conversions.',
            image: 'assets/images/WebDevlopment.png'
        },
        consultation: {
            title: 'Why invest in custom web dev?',
            description: 'Your website is your 24/7 digital salesperson. A technically sound, fast-loading, and UX-optimized website is the foundation of any successful digital marketing and SEO campaign.',
            bullets: [
                {
                    title: 'Scalability',
                    subtitle: 'Grows with your business',
                    iconClass: 'las la-chart-line'
                },
                {
                    title: 'SEO-Optimized',
                    subtitle: 'Built for search engines',
                    iconClass: 'las la-search'
                },
                {
                    title: 'Responsive Design',
                    subtitle: 'Flawless on all devices',
                    iconClass: 'las la-mobile'
                },
                {
                    title: 'Enhanced UX',
                    subtitle: 'Seamless user journeys',
                    iconClass: 'las la-user-check'
                }
            ]
        },
        cycleDiagram: {
            title: 'Technologies We Use',
            description: 'We utilize modern tech stacks and industry best practices to deliver flawless performance and lightning-fast loading speeds.\nWhether you need a dynamic corporate portal or full e-commerce website development, MBR Digitech Solutions ensures every site is SEO-ready from day one. We advise you on UX/UI design principles, scalable architecture, and secure CMS integrations that empower you to manage your content effortlessly.\nA beautifully designed and flawlessly coded website is the critical foundation upon which all your online marketing efforts will succeed.',
            image: 'assets/images/web_dev_cycle.png'
        },
        pills: [
            'Frontend',
            'Backend',
            'Full Stack'
        ],
        roadmap: {
            title: 'Development Lifecycle',
            steps: [
                {
                    number: 1,
                    title: 'Planning & UI/UX',
                    description: 'Mapping out user journeys and wireframing the design.',
                    gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)'
                },
                {
                    number: 2,
                    title: 'Asset Gathering',
                    description: 'Collecting brand guidelines, imagery, and written content.',
                    gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)'
                },
                {
                    number: 3,
                    title: 'Frontend Development',
                    description: 'Building responsive layouts with modern frameworks.',
                    gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)'
                },
                {
                    number: 4,
                    title: 'Backend Integration',
                    description: 'Setting up databases, APIs, and CMS platforms.',
                    gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)'
                },
                {
                    number: 5,
                    title: 'Testing & QA',
                    description: 'Ensuring cross-browser compatibility and resolving bugs.',
                    gradient: 'linear-gradient(135deg, #5c190f 0%, #8c2617 100%)'
                },
                {
                    number: 6,
                    title: 'Launch & Maintenance',
                    description: 'Deploying the site and providing ongoing support.',
                    gradient: 'linear-gradient(135deg, #a17b35 0%, #d4b06a 100%)'
                }
            ]
        }
    };

    ngOnInit(): void {
        // Initialization logic here if needed
    }
}
