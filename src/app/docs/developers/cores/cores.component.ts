import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocSectionComponent } from '../../shared/doc-section.component';

interface ColorItem {
  name: string;
  hex: string;
}

interface BadgeColor {
  name: string;
  label: string;
  bg: string;
}

@Component({
  selector: 'app-dev-cores-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocSectionComponent],
  templateUrl: './cores.component.html',
  styleUrl: './cores.component.scss',
})
export class CoresDevComponent {
  readonly primaryColors: ColorItem[] = [
    { name: 'Primary', hex: '#C41E3A' },
    { name: 'Primary Dark', hex: '#94162B' },
    { name: 'Primary Light', hex: '#E8556A' },
    { name: 'Slate 900', hex: '#0F172A' },
    { name: 'Slate 500', hex: '#64748B' },
    { name: 'Slate 100', hex: '#F1F5F9' },
  ];

  readonly badgeColors: BadgeColor[] = [
    { name: 'Verde', label: '#15BE78', bg: '#D0F2E4' },
    { name: 'Vermelho', label: '#E61E32', bg: '#FAD2D6' },
    { name: 'Laranja', label: '#FF850A', bg: '#FFE7CE' },
    { name: 'Azul', label: '#2A89EF', bg: '#D4E7FC' },
    { name: 'Cinza', label: '#6B7079', bg: '#E5E7EB' },
    { name: 'Amarelo', label: '#F9AB10', bg: '#FEEECF' },
  ];

  readonly codeCssVars = `--badge-verde-label: #15BE78;
--badge-verde-background: #D0F2E4;
--badge-vermelho-label: #E61E32;
--badge-vermelho-background: #FAD2D6;
--badge-laranja-label: #FF850A;
--badge-laranja-background: #FFE7CE;
--badge-azul-label: #2A89EF;
--badge-azul-background: #D4E7FC;
--badge-cinza-label: #6B7079;
--badge-cinza-background: #E5E7EB;
--badge-amarelo-label: #F9AB10;
--badge-amarelo-background: #FEEECF;`;
}