import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <h2>Formulario (protegido por CanDeactivate)</h2>
  <form [formGroup]="miFormulario">
      <input formControlName="campo" placeholder="Campo requerido" />
    </form>
  `
})
export class FormComponent {

  miFormulario: FormGroup;

  constructor(private fb: FormBuilder) {
    this.miFormulario = this.fb.group({
      campo: ['', Validators.required]
    });
  }

//   isFormComplete() {
//     return this.form.get('campo')?.value.trim().length > 0;
//   }
}
