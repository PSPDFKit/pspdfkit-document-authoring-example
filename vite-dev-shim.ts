// Development shim that mimics the production entry point
// In production, the entry point dynamically imports the impl
// In dev mode, we import it directly from the source
export { createDocAuthSystem } from '../../packaging/impl/src/docauth-impl';
export {
	isDocAuthError,
	isInvalidFragmentTypeError,
	isUnsupportedFragmentVersionError,
	isMissingFragmentContentError,
} from '../../packages/api/src/wordprocessing/fragments';

export type {
	DocAuthSystem,
	DocAuthEditorEvents,
	DocAuthEditorEventHandler,
	DocAuthEditor,
	DocAuthDocument,
	Assets,
	CreateEditorOptions,
	CreateDocAuthSystemOptions,
	DocAuthDocumentInput,
	BlobInput,
	ExportPDFOptions,
	ExportDOCXOptions,
	ImportDOCXOptions,
	FontConfig,
	DefaultFontIndex,
	FontIndex,
	FontFile,
	CreateDocumentFromPlaintextOptions,
	TransactionCallback,
	TransactionResult,
	Programmatic,
	UIOptions,
	Locale,
	Unit,
	Action,
	ToolbarItem,
	ToolbarActionItem,
	ToolbarBuiltInItem,
	ToolbarSeparatorItem,
	ToolbarSpacerItem,
	ToolbarCustomItem,
	ToolbarConfig,
	ToolbarLayout,
	ToolbarItemsContext,
	ToolbarItemsCallback,
	CreateSpreadsheetEditorOptions,
	DocAuthSpreadsheetEditor,
	DocAuthSpreadsheet,
	DocAuthSpreadsheetInput,
	ExportSpreadsheetConfig,
	ImportSpreadsheetConfig,
	LoadSpreadsheetOptions,
} from '../../packages/api/src/browser/root';

export type {
	DocAuthError,
	InvalidFragmentTypeError,
	UnsupportedFragmentVersionError,
	MissingFragmentContentError,
} from '../../packages/api/src/wordprocessing/fragments';

import { createDocAuthSystem, defaultToolbarConfig, defaultThemes } from '../../packaging/impl/src/docauth-impl';
// Use the same defaultActions customers get from the published package:
// action IDs, labels and shortcuts only. Passing it to setActions() then
// behaves in this example the way it does for customers.
import { defaultActions } from '../../packages/ui/src/actions/default-actions-standalone';
import {
	isDocAuthError,
	isInvalidFragmentTypeError,
	isUnsupportedFragmentVersionError,
	isMissingFragmentContentError,
} from '../../packages/api/src/wordprocessing/fragments';
import type { DefaultFontIndex } from '../../packages/api/src/browser/root';

export const defaultFontIndex: DefaultFontIndex = { type: 'default-index' };

// re-export defaults directly
export { defaultActions, defaultToolbarConfig, defaultThemes };

// create default export matching production bundle
const defaultExport = {
	createDocAuthSystem,
	defaultFontIndex,
	defaultActions,
	defaultToolbarConfig,
	defaultThemes,
	isDocAuthError,
	isInvalidFragmentTypeError,
	isUnsupportedFragmentVersionError,
	isMissingFragmentContentError,
};

export default defaultExport;
