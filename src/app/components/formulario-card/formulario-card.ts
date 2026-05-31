import { Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-select-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './formulario-card.html',
})
export class SelectPageComponent {
  // Supongamos que la API te devolvió esto:
  private dataDeLaApi = {
    '1': 'Uno',
    '2': 'Dos',
    '3': 'Tres',
  };

  // Al guardarlo en el signal, lo mapeás al toque:
  valores = signal(
    Object.entries(this.dataDeLaApi).map(([key, value]) => ({
      id: key, // La clave ('1', '2')
      texto: value, // El texto ('Uno', 'Dos')
    })),
  );

  // Formulario reactivo que va a controlar el select
  protected miFormulario = new FormGroup({
    seleccionado: new FormControl<string | null>('', [Validators.required]),
  });

  onSubmit() {
    if (this.miFormulario.invalid) return;

    // Acá obtenés el ID que eligió el usuario en el select
    console.log({ valorSeleccionado: this.miFormulario.value.seleccionado });
  }
}
