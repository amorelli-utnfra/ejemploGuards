import { Injectable } from '@angular/core';
import { CanDeactivate } from '@angular/router';
import { FormComponent } from '../pages/form/form.component';

@Injectable({ providedIn: 'root' })
export class FormDeactivateGuard implements CanDeactivate<FormComponent> {
  canDeactivate(component: FormComponent): boolean {
    return component.miFormulario.valid || confirm('El formulario no está completo. ¿Seguro que quieres salir?');
  }
}
