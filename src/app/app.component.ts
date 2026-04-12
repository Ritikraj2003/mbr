import { Component, OnInit, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  standalone: false,
})
export class AppComponent implements OnInit {
  protected readonly title = signal('website');
  isAdminPage = false;
  hideFloatingButtons = false;

  constructor(private router: Router) {}

  ngOnInit() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        const url = event.urlAfterRedirects || event.url;
        this.isAdminPage = url.startsWith('/admin');
        this.hideFloatingButtons = url.startsWith('/admin') || url.includes('/feedback');
      }
    });
  }
}
