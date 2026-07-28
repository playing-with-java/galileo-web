import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const positiveNumberValidator: ValidatorFn = (
  control: AbstractControl<number>,
): ValidationErrors | null => (control.value > 0 ? null : { positiveNumber: true });

export const passwordValidator: ValidatorFn = (
  control: AbstractControl<string>,
): ValidationErrors | null => {
  const value = control.value;
  return !value || value.length >= 6 ? null : { passwordLength: true };
};
