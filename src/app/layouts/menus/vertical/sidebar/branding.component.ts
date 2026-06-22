import { Component } from '@angular/core';

@Component({
  selector: 'app-branding',
  imports: [],
  template: `
    <a href="/" class="flex items-center">
      <img
        src="./assets/images/logo-apps-pmesp/Logo-sid.svg"
        alt="SID Design System"
        class="h-15 w-auto"
      />
    </a>
  `,
})
export class BrandingComponent {}
