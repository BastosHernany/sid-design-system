import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';

interface TypographyItem {
  class: string;
  label: string;
}

@Component({
  selector: 'app-typography-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent],
  templateUrl: './typography-doc.component.html',
  styleUrl: './typography-doc.component.scss',
})
export class TypographyDocComponent {
  readonly typographyScale: TypographyItem[] = [
    { class: 'text-4xl font-bold', label: 'Título da Página (text-4xl / 36px)' },
    { class: 'text-3xl font-bold', label: 'Título Principal (text-3xl / 30px)' },
    { class: 'text-2xl font-semibold', label: 'Título Secundário (text-2xl / 24px)' },
    { class: 'text-xl font-semibold', label: 'Subtítulo (text-xl / 20px)' },
    { class: 'text-lg', label: 'Corpo grande (text-lg / 18px)' },
    { class: 'text-base', label: 'Corpo padrão (text-base / 16px)' },
    { class: 'text-sm', label: 'Texto pequeno (text-sm / 14px)' },
    { class: 'text-xs', label: 'Legenda (text-xs / 12px)' },
  ];
}
