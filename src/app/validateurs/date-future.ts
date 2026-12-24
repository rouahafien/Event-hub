import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function dateFuture(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const date = new Date(control.value);
    return Number.isNaN(date.getTime()) || date.getTime() <= Date.now()
      ? { dateFuture: true }
      : null;
  };
}
