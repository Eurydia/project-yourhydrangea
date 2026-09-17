import { Component, HostListener, output, signal } from '@angular/core';

@Component({
  selector: 'app-hydrangea-flower',
  templateUrl: './hydrangea-flower.component.html',
  styleUrl: './hydrangea-flower.component.css',
})
export class HydrangeaFlowerComponent {
  readonly activated = output<void>();
  protected readonly opened = signal(false);
  protected readonly pressed = signal(false);

  protected celebrate(): void {
    this.opened.set(true);
    this.pressed.set(false);
    this.activated.emit();
  }

  protected pressStart(event: PointerEvent): void {
    this.pressed.set(true);
    (event.currentTarget as HTMLButtonElement).setPointerCapture(event.pointerId);
  }

  protected pressEnd(): void {
    this.pressed.set(false);
  }

  protected releaseIfIdle(event: PointerEvent): void {
    if (event.buttons === 0) {
      this.pressEnd();
    }
  }

  @HostListener('window:pointerup')
  @HostListener('window:pointercancel')
  @HostListener('window:mouseup')
  @HostListener('window:touchend')
  @HostListener('window:touchcancel')
  @HostListener('window:click')
  protected releaseWindow(): void {
    this.pressEnd();
  }

  @HostListener('window:blur')
  protected releaseBlur(): void {
    this.pressEnd();
  }
}
