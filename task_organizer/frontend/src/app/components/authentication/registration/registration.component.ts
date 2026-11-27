import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { FormGroup, FormControl, Validators, AbstractControl, ValidationErrors, ValidatorFn, ReactiveFormsModule, FormGroupDirective, NgForm } from '@angular/forms';
import { AuthService } from '../../../services/auth/auth.service';
import { SnackBarService } from '../../../services/common/snack-bar.service';
import { ErrorStateMatcher } from '@angular/material/core';

export const passwordsMatchValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  if (!password || !confirmPassword) {
    return null;
  }

  return password === confirmPassword
    ? null
    : { passwordMismatch: true };
};

@Component({
  selector: 'app-registration',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    RouterLink,
    MatCardModule,
    ReactiveFormsModule
  ],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.scss'
})
export class RegistrationComponent {
  hide = [signal(true), signal(true)];
  form = new FormGroup(
    {
      name: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required]
      }),
      email: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.email],
      }),
      password: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
      confirmPassword: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      })
    },
    {
      validators: [passwordsMatchValidator],
    },
  );
  confirmPasswordMatcher: ErrorStateMatcher = {
    isErrorState: (
      control: FormControl | null,
      form: FormGroupDirective | NgForm | null,
    ): boolean => {
      const submitted = form?.submitted ?? false;
      const passwordMismatch =
        control?.parent?.hasError('passwordMismatch') ?? false;

      return !!(
        control &&
        (
          (control.invalid && (control.touched || submitted)) ||
          (passwordMismatch && (control.touched || submitted))
        )
      );
    },
  };

  constructor(
    private authService: AuthService,
    private snackBarService: SnackBarService
  ) { }

  showPassword(event: MouseEvent, id: number) {
    this.hide[id].set(!this.hide[id]());
    event.stopPropagation();
  }

  register() {
    if (this.form.invalid) {
      return;
    }

    this.authService.registerUser({
      name: this.form.controls.name.value,
      username: this.form.controls.email.value,
      password: this.form.controls.password.value
    }).subscribe({
      next: (res) => {
        const message = 'Account created successfully';
        this.snackBarService.openSnackBar(message);
      },
      error: () => {
        const message = 'Error creating account';
        this.snackBarService.openSnackBar(message);
      }
    })
  }
}
