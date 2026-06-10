import { Component } from '@angular/core';
import { CoreService } from '@services/core.service';

@Component({
  selector: 'app-branding',
  imports: [],
  template: `
    <a href="/" class="logodark">
      <img
        src="./assets/images/logo-apps-pmesp/pmesp-logo.png"
        alt="logo"
        class="h-12 w-auto"
      />
    </a>

    <a href="/" class="logolight">
      <img
        src="./assets/images/logos/light-logo.svg"
        class="align-middle m-2 rtl:-scale-x-100"
        alt="logo"
      />
    </a>
  `,
})
export class BrandingComponent {
  options = this.settings.getOptions();
  constructor(private settings: CoreService) { }
}
