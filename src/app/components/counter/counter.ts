import { Component, effect, inject, input, numberAttribute, output, signal } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { Highlight } from '../../directives/highlight/highlight';
import { Wikipedia } from '../../services/wikipedia/wikipedia';

@Component({
  selector: 'app-counter',
  imports: [MatButton, MatIconButton, MatIcon, Highlight],
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class Counter {
  max = input<number>(15);
  min = input<number>(-200);

  countChanged = output<number>();

  currentCount = signal<number>(0);

  wikipediaService = inject(Wikipedia);

  constructor() {
    effect(() => {
      const currentCount = this.currentCount();
      this.countChanged.emit(currentCount);
    });
  }

  incrementCount() {
    this.currentCount.update((previousValue) => {
      return previousValue + 1;
    });
  }

  decreaseCount() {
    this.currentCount.update((previousValue) => {
      return previousValue - 1;
    });
  }

  halveCount() {
    this.currentCount.update((previousValue) => Math.ceil(previousValue / 2));
  }

  doubleCount() {
    this.currentCount.update((previousValue) => previousValue * 2);
  }

  squareRootCount() {
    this.currentCount.update((previousValue) => Math.round(Math.sqrt(previousValue)));
  }
}
