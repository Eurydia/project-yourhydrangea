import { Component, input } from '@angular/core';

@Component({
  selector: 'app-botanical-print',
  templateUrl: './botanical-print.component.html',
  styleUrl: './botanical-print.component.css',
})
export class BotanicalPrintComponent {
  readonly side = input<'left' | 'right'>('left');
}
