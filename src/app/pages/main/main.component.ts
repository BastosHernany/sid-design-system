import {Component} from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {FullScreenLayoutComponent} from "../../layouts/content-layouts/full-screen/full-screen-layout.component";
import { MinhaSolicitacoesComponent } from "@app/pages/minha-solicitacoes/minha-solicitacoes.component";

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    FullScreenLayoutComponent,
    MinhaSolicitacoesComponent
],
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss']
})
export class MainComponent {
  // Dados do formulário
  formData = {
    nome: '',
    email: ''
  };

  isFormValid: boolean = false;
  isUOSelected: boolean = false;

  onInsert(event: any) {
    // this._escalaConfig.id = uuidv4();
    // this._escalaConfigService.insert(this._escalaConfig)
    //   .subscribe(response => {
    //     if (response.status === 201) {
    //       this.alert = {
    //         type: 'success',
    //         message: 'Configuração de Escala criada com sucesso!',
    //       };
    //       this.showAlert = true;
    //       setTimeout(() => {
    //         this.showAlert = false;
    //       }, 4000);
    //     }
    //   });
  }

  onUpdate(event: any) {

    if (this.isNewMode()) {
      this.onInsert(event);
    }

    // this._escalaConfigService.update(this._escalaConfig)
    //   .subscribe(response => {
    //     if (response.status === 200) {
    //       this.alert = {
    //         type: 'success',
    //         message: 'Configuração de Escala atualizada com sucesso!',
    //       };
    //       this.showAlert = true;
    //       setTimeout(() => {
    //         this.showAlert = false;
    //       }, 4000);
    //     }
    //   });
  }

  isNewMode(): boolean {
    return true
  }

  onInactive(event: any) {
    // this._escalaConfigService.inactive(this._escalaConfig)
    //   .subscribe(response => {
    //     if (response.status === 200) {
    //       this.alert = {
    //         type: 'success',
    //         message: 'Configuração de Escala atualizada com sucesso!',
    //       };
    //       this.showAlert = true;
    //       setTimeout(() => {
    //         this.showAlert = false;
    //       }, 4000);
    //     }
    //   });
  }

  onActive(event: any) {
    // this._escalaConfigService.active(this._escalaConfig)
    //   .subscribe(response => {
    //     if (response.status === 200) {
    //       this.alert = {
    //         type: 'success',
    //         message: 'Configuração de Escala atualizada com sucesso!',
    //       };
    //       this.showAlert = true;
    //       setTimeout(() => {
    //         this.showAlert = false;
    //       }, 4000);
    //     }
    //   });
  }

  onDelete(event: any) {
    // this._escalaConfigService.delete(this._escalaConfig.id)
    //   .subscribe(response => {
    //     if (response.status === 200) {
    //       this.alert = {
    //         type: 'success',
    //         message: 'Configuração de Escala excluída com sucesso!',
    //       };
    //       this.showAlert = true;
    //       setTimeout(() => {
    //         this.showAlert = false;
    //       }, 4000);
    //     }
    //   });
  }
  // Método para atualizar preview
  updatePreview(field: string, value: string) {
    this.formData[field as keyof typeof this.formData] = value;
  }


}
