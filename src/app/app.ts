import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { AnalyticsService } from './services/analytics.service';
import { SeoService } from './services/seo.service';
import { ConsentBanner } from './shared/consent-banner/consent-banner';
import { Intro } from './shared/intro/intro';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Intro, ConsentBanner],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.css',
})
export class App {
  constructor() {
    inject(SeoService).init();
    inject(AnalyticsService).init();
  }
}
