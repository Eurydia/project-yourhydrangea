import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

const THAILAND_REGION_TIME_ZONES = new Set([
  'Asia/Bangkok',
  'Asia/Ho_Chi_Minh',
  'Asia/Phnom_Penh',
  'Asia/Saigon',
  'Asia/Vientiane',
]);

@Injectable({ providedIn: 'root' })
export class BrowserRegionService {
  readonly showThaiTranslation = signal(false);

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    if (isPlatformBrowser(platformId)) {
      this.showThaiTranslation.set(this.isThailandRegion());
    }
  }

  private isThailandRegion(): boolean {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return THAILAND_REGION_TIME_ZONES.has(timeZone);
  }
}
