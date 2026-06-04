import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Wikipedia {
  glossar = signal<string[]>(['Duden', 'Flöte', '5G']);
}
