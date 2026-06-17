import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-button-primary',
  imports: [RouterLink],
  templateUrl: './button-primary.component.html',
  styleUrl: './button-primary.component.scss',
})
export class ButtonPrimaryComponent {

  label = input<string>('Botão Primário');
  routerLink = input<string | any[] | null>(null);
  mostrarIcone = input<boolean>(false);
  nomeIcone = input<string>('');

  onClick = output<void>();
  executarAcao(): void {
    this.onClick.emit();
  }

}
