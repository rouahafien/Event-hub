import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function placesDisponibles(restantes: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valeur = Number(control.value);
    return Number.isFinite(valeur) && valeur <= restantes ? null : { placesDisponibles: { restantes } };
  };
}
