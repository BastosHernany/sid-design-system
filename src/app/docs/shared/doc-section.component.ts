import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-doc-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  templateUrl: './doc-section.component.html',
  styleUrl: './doc-section.component.scss',
})
export class DocSectionComponent {
  title = input<string>('');
  description = input<string>('');
  hasPreview = input<boolean>(true);
  hasCode = input<boolean>(true);
}
