import { Component } from '@angular/core';
import { MatCard } from "@angular/material/card";
import { MatDivider } from "@angular/material/divider";
import { MaterialModule } from '@app/material.module';
import { ButtonGroupComponent } from "@app/shared/components/button-group/button-group.component";

@Component({
  selector: 'app-nova-solicitacao',
  imports: [MatCard, MatDivider, MaterialModule, ButtonGroupComponent],
  templateUrl: './nova-solicitacao.component.html',
  styleUrl: './nova-solicitacao.component.scss',
})
export class NovaSolicitacaoComponent {

}
