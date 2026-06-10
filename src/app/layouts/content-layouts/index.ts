/**
 * Content Layouts - Barrel Export
 *
 * Facilita a importação de todos os layouts de conteúdo em um único import
 *
 * @example
 * ```typescript
 * import {
 *   TwoColumnsLayoutComponent,
 *   TwoRowsLayoutComponent,
 *   SidebarContentLayoutComponent,
 *   GridLayoutComponent,
 *   ThreeColumnsLayoutComponent
 * } from '@layouts/content-layouts';
 * ```
 */

// Importar os componentes
import { TwoColumnsLayoutComponent } from './two-columns/two-columns-layout.component';
import { TwoRowsLayoutComponent } from './two-rows/two-rows-layout.component';
import { SidebarContentLayoutComponent } from './sidebar-content/sidebar-content-layout.component';
import { GridLayoutComponent } from './grid-layout/grid-layout.component';
import { ThreeColumnsLayoutComponent } from './three-columns/three-columns-layout.component';

// Exportar os componentes
export { TwoColumnsLayoutComponent } from './two-columns/two-columns-layout.component';
export { TwoRowsLayoutComponent } from './two-rows/two-rows-layout.component';
export { SidebarContentLayoutComponent } from './sidebar-content/sidebar-content-layout.component';
export { GridLayoutComponent } from './grid-layout/grid-layout.component';
export { ThreeColumnsLayoutComponent } from './three-columns/three-columns-layout.component';

/**
 * Array com todos os componentes de layout para facilitar importação em módulos
 */
export const CONTENT_LAYOUTS = [
  TwoColumnsLayoutComponent,
  TwoRowsLayoutComponent,
  SidebarContentLayoutComponent,
  GridLayoutComponent,
  ThreeColumnsLayoutComponent
] as const;
