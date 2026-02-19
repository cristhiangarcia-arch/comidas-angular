
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function requiredTrim(control: AbstractControl): ValidationErrors | null {
  const v = String(control.value ?? '').trim();
  return v.length === 0 ? { requiredTrim: true } : null;
}


export function noContainsWord(word: string): ValidatorFn {
  const w = word.toLowerCase();
  return (control: AbstractControl): ValidationErrors | null => {
    const v = String(control.value ?? '').toLowerCase();
    return v.includes(w) ? { noContainsWord: { word } } : null;
  };
}


export function imageUrlExtension(exts: string[] = ['png', 'jpg', 'jpeg']): ValidatorFn {
  const pattern = new RegExp(`\\.(${exts.map((x) => x.replace('.', '')).join('|')})(\\?.*)?$`, 'i');

  return (control: AbstractControl): ValidationErrors | null => {
    const v = String(control.value ?? '').trim();
    if (!v) return null;
    return pattern.test(v) ? null : { imageExt: true };
  };
}

export function yearBetween(minYear: number, maxYear: number = new Date().getFullYear()): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const n = Number(control.value);
    if (!Number.isFinite(n)) return { year: true };
    if (n < minYear || n > maxYear) return { yearBetween: { minYear, maxYear } };
    return null;
  };
}
