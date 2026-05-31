import { Component, inject } from '@angular/core';
import { PeticionService } from '../../services/operacion-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-formulario-tabla',
  imports: [ReactiveFormsModule],
  templateUrl: './formulario-tabla.html',
})
export class FormularioTabla {
  // 1. Inyectamos tu servicio de peticiones
  protected peticionServicio = inject(PeticionService);

  // 2. Formulario Reactivo preparado
  protected miFormulario = new FormGroup({
    search: new FormControl<string | null>('', [
      Validators.required,
      Validators.minLength(4),
      Validators.maxLength(10),
    ]),

    // 💡 SI QUERÉS AGREGAR OTRO INPUT: Descomentá acá abajo y agregalo en el HTML
    // otroInput: new FormControl<string | null>('', [Validators.required]),
  });

  // 3. Envío del formulario
  onSubmit() {
    if (this.miFormulario.invalid) return;

    // Obtenemos los valores de forma segura
    // const { search, otroInput } = this.miFormulario.value) por si tengo mas input
    const { search } = this.miFormulario.value;

    if (search) {
      // Llamamos al método de tu servicio (ej: getData o el que definas)
      // Podés pasarle el parámetro 'search' si tu servicio lo requiere
      // this.peticionServicio.getPeticion();
    }
  }
}
