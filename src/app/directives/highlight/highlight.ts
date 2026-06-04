import { Directive, ElementRef, inject, input, signal } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': "highlight(appHighlight() || 'yellow')",
    '(mouseleave)': 'highlight(null)',
  },
})
export class Highlight {
  appHighlight = input<string | null>(null);

  elementRef = inject(ElementRef);

  constructor() {}

  highlight(color: string | null) {
    this.elementRef.nativeElement.style.backgroundColor = color;
  }
}
