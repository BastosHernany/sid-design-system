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
    showIcon = input<boolean>(false);
    nameIcon = input<string>('');

  onClick = output<void>();
  executeAction(): void {
    this.onClick.emit();
  }

}
