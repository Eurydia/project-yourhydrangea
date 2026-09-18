import { Component } from '@angular/core';

import { BotanicalPrintComponent } from './components/botanical-print/botanical-print.component';
import { EncouragementComponent } from './components/encouragement/encouragement.component';
import { HydrangeaFlowerComponent } from './components/hydrangea-flower/hydrangea-flower.component';
import { SceneDecorComponent } from './components/scene-decor/scene-decor.component';
import { BrowserRegionService } from './services/browser-region.service';
import { EncouragementService } from './services/encouragement.service';

@Component({
  selector: 'app-root',
  imports: [SceneDecorComponent, EncouragementComponent, BotanicalPrintComponent, HydrangeaFlowerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  constructor(
    protected readonly encouragement: EncouragementService,
    protected readonly browserRegion: BrowserRegionService,
  ) {}

  protected onFlowerActivated(): void {
    this.encouragement.registerPress();
  }
}
