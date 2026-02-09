import { getSheetsService, FormatSheetOptions, DataValidation } from '../google/sheets.js';

/**
 * Format a sheet with styling options
 */
export async function formatSheet(args: {
  spreadsheet_id: string;
  sheet_name: string;
  header_style?: {
    background_color?: string;
    text_color?: string;
    bold?: boolean;
    font_size?: number;
    freeze?: boolean;
  };
  columns?: Array<{
    column: string;
    width?: number;
  }>;
  alternate_row_colors?: {
    first_color: string;
    second_color: string;
  };
  dry_run?: boolean;
}): Promise<object> {
  const service = getSheetsService();
  
  const options: FormatSheetOptions = {};
  
  if (args.header_style) {
    options.headerStyle = {
      backgroundColor: args.header_style.background_color,
      textColor: args.header_style.text_color,
      bold: args.header_style.bold,
      fontSize: args.header_style.font_size,
      freeze: args.header_style.freeze,
    };
  }
  
  if (args.columns) {
    options.columns = args.columns.map((col) => ({
      column: col.column,
      width: col.width,
    }));
  }
  
  if (args.alternate_row_colors) {
    options.alternateRowColors = {
      firstColor: args.alternate_row_colors.first_color,
      secondColor: args.alternate_row_colors.second_color,
    };
  }
  
  const result = await service.formatSheet(
    args.spreadsheet_id,
    args.sheet_name,
    options,
    args.dry_run ?? false
  );
  
  return {
    success: result.success,
    message: result.message,
    dry_run: args.dry_run ?? false,
  };
}

/**
 * Set data validation for a column
 */
export async function setDataValidation(args: {
  spreadsheet_id: string;
  sheet_name: string;
  column: string;
  validation_type: 'dropdown' | 'number' | 'date' | 'checkbox' | 'custom';
  values?: string[];
  min?: number;
  max?: number;
  formula?: string;
  allow_invalid?: boolean;
  help_text?: string;
  start_row?: number;
  dry_run?: boolean;
}): Promise<object> {
  const service = getSheetsService();
  
  const validation: DataValidation = {
    type: args.validation_type,
    values: args.values,
    min: args.min,
    max: args.max,
    formula: args.formula,
    allowInvalid: args.allow_invalid,
    helpText: args.help_text,
  };
  
  const result = await service.setDataValidation(
    args.spreadsheet_id,
    args.sheet_name,
    args.column,
    validation,
    args.start_row ?? 2,
    args.dry_run ?? false
  );
  
  return {
    success: result.success,
    message: result.message,
    column: args.column,
    validation_type: args.validation_type,
    dry_run: args.dry_run ?? false,
  };
}

