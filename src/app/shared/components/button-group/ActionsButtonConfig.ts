import {ActionConfig} from "./ActionConfig";

export interface ActionsButtonConfig {
  insert: ActionConfig;
  save: ActionConfig;
  edit: ActionConfig;
  goBack: ActionConfig;
  update: ActionConfig;
  active: ActionConfig;
  inactive: ActionConfig;
  delete: ActionConfig;
  pdfExport: ActionConfig;
  excelExport: ActionConfig;
  expand: ActionConfig;
}
