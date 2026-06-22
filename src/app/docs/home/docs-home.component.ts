import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonPrimaryComponent } from '@app/shared/components/button-primary/button-primary.component';
import { ButtonSecondaryComponent } from '@app/shared/components/button-secondary/button-secondary.component';

interface TechItem {
  name: string;
  imageSrc?: string;
  imageAlt?: string;
  color: string;
  textColor: string;
}

@Component({
  selector: 'app-docs-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, RouterLink, ButtonPrimaryComponent, ButtonSecondaryComponent],
  templateUrl: './docs-home.component.html',
  styleUrl: './docs-home.component.scss',
})
export class DocsHomeComponent {
  readonly techStack: TechItem[] = [
    {
      name: 'Angular Material',
      imageSrc: '/assets/images/svgs/icon-angular-material.svg',
      imageAlt: 'Angular Material',
      color: '#E8EAF6',
      textColor: '#1A237E'
    },
    {
      name: 'TypeScript',
      imageSrc: '/assets/images/svgs/icon-typescript.svg',
      imageAlt: 'TypeScript',
      color: '#eff6ff',
      textColor: '#1d4ed8',
    },
    {
      name: 'Angular 20+',
      imageSrc: '/assets/images/svgs/icon-angular.svg',
      imageAlt: 'Angular 20+',
      color: '#fef2f2',
      textColor: '#b91c1c',
    },
    {
      name: 'Tailwind CSS',
      imageSrc: '/assets/images/svgs/icon-tailwind.svg',
      imageAlt: 'Tailwind CSS',
      color: '#EAF9FF',
      textColor: '#38BDF8',
    },
    {
      name: 'HTML',
      imageSrc: '/assets/images/svgs/icon-html.svg',
      imageAlt: 'HTML',
      color: '#FFE0D3',
      textColor: '#E44D26',
    },
    {
      name: 'SCSS',
      imageSrc: '/assets/images/svgs/icon-scss.svg',
      imageAlt: 'SCSS',
      color: '#FFD6EB',
      textColor: '#CD679A',
    },
    {
      name: 'Figma',
      imageSrc: '/assets/images/svgs/icon-figma.svg',
      imageAlt: 'Figma',
      color: '#f0fdf4',
      textColor: '#15803d',
    },
  ];
}
