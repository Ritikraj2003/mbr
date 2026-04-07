import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  standalone: false
})
export class AboutComponent {
  protected whoWeServe = [
    { label: 'Startups & Small Businesses', icon: '🚀' },
    { label: 'Coaches & Personal Brands', icon: '🎯' },
    { label: 'E-commerce Brands', icon: '🛒' },
    { label: 'Wellness & Lifestyle', icon: '🌿' },
    { label: 'Real Estate & Events', icon: '🏛️' },
    { label: 'Professional Services', icon: '💼' },
    { label: 'Educational Platforms', icon: '📚' },
    { label: 'SaaS & Tech Companies', icon: '💡' },
    { label: 'FMCG & Retail Brands', icon: '🏪' },
  ];

  protected clients = [
    { name: 'NIKE', industry: 'Sports & Performance', color: '#ff5722', abbr: 'NK' },
    { name: 'ADIDAS', industry: 'Sports & Lifestyle', color: '#000000', abbr: 'AD' },
    { name: 'SOBHA', industry: 'Real Estate & Luxury', color: '#8d6e38', abbr: 'SB' },
    { name: 'redBus', industry: 'Travel & Mobility', color: '#d32f2f', abbr: 'RB' },
    { name: 'TONI&GUY', industry: 'Fashion & Beauty', color: '#1a1a1a', abbr: 'TG' },
    { name: 'RAXA', industry: 'Security & Enterprise', color: '#1565c0', abbr: 'RX' },
    { name: 'LOGOPE', industry: 'Logistics & Tech', color: '#6a1b9a', abbr: 'LP' },
    { name: 'RDI', industry: 'Corporate Solutions', color: '#37474f', abbr: 'RD' },
  ];
  protected values = [
    {
      num: 1, title: 'Transparency',
      desc: 'Clear reporting, honest communication, and straightforward strategy — no hidden fees, no fluff.',
    },
    {
      num: 2, title: 'Performance',
      desc: 'ROI-driven campaigns. Real leads. Real revenue. Not just impressions or vanity metrics.',
    },
    {
      num: 3, title: 'Creativity',
      desc: 'Scroll-stopping visuals and storytelling that converts audiences into loyal customers.',
    },
    {
      num: 4, title: 'Tracking & Analysis',
      desc: 'We assess what\'s working and what\'s not, continuously optimizing for peak performance.',
    },
    {
      num: 5, title: 'Refinement',
      desc: 'After analysing outcomes, we adjust your digital plan — ads, SEO, social, and more.',
    },
    {
      num: 6, title: 'Scale & Repeat',
      desc: 'Once goals are achieved, we restart the cycle at a higher level — compounding your growth.',
    },
  ];

  protected team = [
    { name: 'Aman Kumar', role: 'Founder & CEO', exp: 'Agency Builder & Growth Strategist', img: 'https://ui-avatars.com/api/?name=Aman+Kumar&background=5c190f&color=fff&size=400' },
    { name: 'Avinash', role: 'SDE (Backend)', exp: '3+ Years • System Design & Architecture', img: 'https://ui-avatars.com/api/?name=Avinash&background=a17b35&color=fff&size=400' },
    { name: 'Sujal Pal', role: 'SDE (Web)', exp: '2+ Years • React & Next.js Specialist', img: 'https://ui-avatars.com/api/?name=Sujal+Pal&background=5c190f&color=fff&size=400' },
    { name: 'Akash Kumar', role: 'SDE (Frontend)', exp: '2+ Years • Creative UI Engineering', img: 'https://ui-avatars.com/api/?name=Akash+Kumar&background=a17b35&color=fff&size=400' },
    { name: 'Rohit Kumar', role: 'Team Manager', exp: '5+ Years • Executive Leadership', img: 'https://ui-avatars.com/api/?name=Rohit+Kumar&background=5c190f&color=fff&size=400' },
    { name: 'Aman K.', role: 'UI/UX Designer', exp: '3+ Years • Product & Visual Design', img: 'https://ui-avatars.com/api/?name=Aman+K&background=a17b35&color=fff&size=400' },
    { name: 'Sagar M.', role: 'SEO Specialist', exp: '4+ Years • Growth & Analytics', img: 'https://ui-avatars.com/api/?name=Sagar+M&background=5c190f&color=fff&size=400' },
    { name: 'Vivek Singh', role: 'Content Creator', exp: '3+ Years • Brand Storytelling', img: 'https://ui-avatars.com/api/?name=Vivek+Singh&background=a17b35&color=fff&size=400' }
  ];
}
