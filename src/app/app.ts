import { Component, HostListener, signal } from '@angular/core';

type Encouragement = {
  english: string;
  thai: string;
};

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly encouragements: Encouragement[] = [
    {
      english: 'You are not behind; you are growing in your own time.',
      thai: 'ไม่ได้ช้าเกินไป กำลังเติบโตในจังหวะของตัวเอง',
    },
    {
      english: 'You do not have to be strong every day.',
      thai: 'ไม่จำเป็นต้องเข้มแข็งตลอดเวลาก็ได้',
    },
    {
      english: 'Rest is part of becoming, not something you must earn.',
      thai: 'พักได้ ไม่ต้องรอให้หมดแรง การพักก็เป็นส่วนหนึ่งของการเติบโต',
    },
    {
      english: 'A new beginning does not need to be loud.',
      thai: 'การเริ่มต้นใหม่ไม่จำเป็นต้องยิ่งใหญ่ แค่เริ่มจากตรงนี้ก็พอ',
    },
    {
      english: 'Offer yourself the kindness you give so freely to others.',
      thai: 'อ่อนโยนกับตัวเองให้เหมือนที่อ่อนโยนกับคนรอบข้าง',
    },
  ];
  private pressCount = 0;
  private pressesUntilEncouragement = this.nextThreshold();
  private encouragementIndex = 0;

  protected readonly bloomOpen = signal(false);
  protected readonly isPressed = signal(false);
  protected readonly encouragement = signal<Encouragement>({ english: '', thai: '' });

  protected celebrate(): void {
    this.bloomOpen.set(true);
    this.isPressed.set(false);
    this.pressCount += 1;

    if (this.pressCount >= this.pressesUntilEncouragement) {
      this.encouragement.set(this.nextEncouragement());
      this.pressCount = 0;
      this.pressesUntilEncouragement = this.nextThreshold();
    }
  }

  private nextThreshold(): number {
    return Math.floor(Math.random() * 3) + 5;
  }

  private nextEncouragement(): Encouragement {
    const message = this.encouragements[this.encouragementIndex] ?? this.encouragements[0];
    this.encouragementIndex = (this.encouragementIndex + 1) % this.encouragements.length;
    return message;
  }

  protected pressStart(event: PointerEvent): void {
    this.isPressed.set(true);
    (event.currentTarget as HTMLButtonElement).setPointerCapture(event.pointerId);
  }

  protected pressEnd(_event?: Event): void {
    this.isPressed.set(false);
  }

  protected releaseIfIdle(event: PointerEvent): void {
    if (event.buttons === 0) {
      this.pressEnd(event);
    }
  }

  @HostListener('window:pointerup', ['$event'])
  @HostListener('window:pointercancel', ['$event'])
  @HostListener('window:mouseup', ['$event'])
  @HostListener('window:touchend', ['$event'])
  @HostListener('window:touchcancel', ['$event'])
  @HostListener('window:click', ['$event'])
  protected releaseWindow(event: Event): void {
    this.pressEnd(event);
  }

  @HostListener('window:blur')
  protected releaseBlur(): void {
    this.pressEnd();
  }
}
