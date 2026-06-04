import { Component, signal } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-clock',
  imports: [DatePipe],
  templateUrl: './clock.html',
  styleUrl: './clock.scss',
})
export class Clock {
  date = signal<Date>(new Date());

  constructor() {
    setInterval(() => {
      this.date.set(new Date());
    }, 1000);
  }

  clickOnHeading() {
    console.log('ah du hast geklickt auf den Titel');
  }
}
