import { Component, ChangeDetectionStrategy, input, output, effect } from '@angular/core';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './news.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsComponent {
  appLogoUrl = input<string | null>(null);
  newsUrl = input.required<string | null>();
  navigate = output<void>();

  constructor() {
    effect(() => {
      const url = this.newsUrl();
      if (url) {
        window.open(url, '_blank');
        // Navigate back immediately after attempting to open the new tab
        this.goBack();
      }
    });
  }

  goBack() {
    this.navigate.emit();
  }
}