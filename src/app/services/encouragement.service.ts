import { Injectable, signal } from '@angular/core';

import { ENCOURAGEMENTS } from '../data/encouragements';
import type { Encouragement } from '../models/encouragement.model';

@Injectable({ providedIn: 'root' })
export class EncouragementService {
  private pressCount = 0;
  private pressesUntilEncouragement = this.nextThreshold();
  private encouragementIndex = 0;

  readonly message = signal<Encouragement | null>(null);

  registerPress(): void {
    this.pressCount += 1;

    if (this.pressCount < this.pressesUntilEncouragement) {
      return;
    }

    this.message.set(this.nextMessage());
    this.pressCount = 0;
    this.pressesUntilEncouragement = this.nextThreshold();
  }

  private nextThreshold(): number {
    return Math.floor(Math.random() * 3) + 5;
  }

  private nextMessage(): Encouragement {
    const message = ENCOURAGEMENTS[this.encouragementIndex] ?? ENCOURAGEMENTS[0];
    this.encouragementIndex = (this.encouragementIndex + 1) % ENCOURAGEMENTS.length;
    return message;
  }
}
