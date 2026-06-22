import { Component, ViewEncapsulation } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppHorizontalHeaderComponent } from './horizontal/header/header.component';

@Component({
  selector: 'app-full',
  imports: [RouterModule, AppHorizontalHeaderComponent],
  templateUrl: './full.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class FullComponent {}
