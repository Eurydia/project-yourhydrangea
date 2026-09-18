import { Component, input } from '@angular/core';

import type { Encouragement } from '../../models/encouragement.model';

@Component({
  selector: 'app-encouragement',
  templateUrl: './encouragement.component.html',
  styleUrl: './encouragement.component.css',
})
export class EncouragementComponent {
  readonly message = input<Encouragement | null>(null);
  readonly showThai = input(false);
}
