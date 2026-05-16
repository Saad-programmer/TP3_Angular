import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'initiales',
  standalone: true
})
export class InitialesPipe implements PipeTransform {

  transform(value: string, sep: string = '.'): string {
    if (!value || value.trim() === '') return '';

    return value
      .trim()
      .split(' ')
      .filter(mot => mot.length > 0)
      .map(mot => mot[0].toUpperCase())
      .join(sep);
  }
}