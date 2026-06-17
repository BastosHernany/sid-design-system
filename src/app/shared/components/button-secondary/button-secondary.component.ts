import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-button-secondary',
  imports: [RouterLink],
  templateUrl: './button-secondary.component.html',
  styleUrl: './button-secondary.component.scss',
})
export class ButtonSecondaryComponent {

    label = input<string>('Botão Secundário');
    routerLink = input<string | any[] | null>(null);
    mostrarIcone = input<boolean>(false);
    nomeIcone = input<string>('');

  onClick = output<void>();
  executarAcao(): void {
    this.onClick.emit();
  }

}
