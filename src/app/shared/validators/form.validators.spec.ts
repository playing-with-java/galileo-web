import { FormControl } from '@angular/forms';
import { passwordValidator, positiveNumberValidator } from './form.validators';

describe('form validators', () => {
  it('requires a positive product price', () => {
    expect(positiveNumberValidator(new FormControl(0))).toEqual({ positiveNumber: true });
    expect(positiveNumberValidator(new FormControl(1))).toBeNull();
  });

  it('allows an empty optional password and rejects short passwords', () => {
    expect(passwordValidator(new FormControl(''))).toBeNull();
    expect(passwordValidator(new FormControl('12345'))).toEqual({ passwordLength: true });
    expect(passwordValidator(new FormControl('123456'))).toBeNull();
  });
});
