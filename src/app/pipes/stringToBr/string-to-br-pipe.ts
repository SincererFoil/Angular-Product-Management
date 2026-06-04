import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'stringToBr',
})
export class StringToBrPipe implements PipeTransform {
  transform(value: string): string {
    return value.replaceAll('\n', '<br>');
  }
}
