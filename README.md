# @epicscrum/document-engine

Shared document-generation primitives for `@epicscrum/*` applications: PDF filename builders, a browser element print helper, and a `@react-pdf/renderer` header identity component.

## Install

Pin the exact version — this package does not follow semver-compatible guarantees across minor releases yet:

```sh
npm install --save-exact @epicscrum/document-engine
```

### Peer dependencies

The `./pdf` entry point renders with `@react-pdf/renderer` and `react`. Install both in the consuming app if you use that entry point:

```sh
npm install --save-exact @react-pdf/renderer@">=3.0.0" react@">=18.0.0"
```

The root `.` entry point has no runtime dependency on React or `@react-pdf/renderer`.

## Entry points

The package exposes two subpaths, split so apps that only need filename/print helpers don't need to pull in `@react-pdf/renderer`.

### `@epicscrum/document-engine` (root)

Plain TypeScript, no React or rendering dependency.

- `sanitizeFileNamePart(value: string): string` — strips filesystem-unsafe characters and collapses whitespace.
- `formatFileDate(input: string | Date): string` — formats a date as `DD-Mon-YYYY`.
- `buildProvisionalPdfFilename(input: ProvisionalPdfFilenameInput): string` — builds a filename for a document that may still be provisional (e.g. awaiting a document number).
- `receiptPdfFileName(receipt: { client_name?: string; receipt_date: string }): string` — builds a receipt PDF filename.
- `incomeStatementPdfFileName(input: { organisationName?: string; periodLabel: string; basisLabel: string; issuedDate?: Date }): string` — builds an income statement PDF filename.
- `printElementDocument(elementId: string, title: string): boolean` — opens a popup window containing the given element's HTML (with page stylesheets copied over) and triggers `window.print()`. Returns `false` when not running in a browser or when the element/popup isn't available.

```ts
import { buildProvisionalPdfFilename, printElementDocument } from "@epicscrum/document-engine";

const filename = buildProvisionalPdfFilename({
  clientName: "Acme Ltd",
  docNumber: "INV-0042",
});

printElementDocument("invoice-preview", "Invoice INV-0042");
```

### `@epicscrum/document-engine/pdf`

Requires `@react-pdf/renderer` and `react` (see peer dependencies above).

- `PdfHeaderIdentity(props: { name?: string; logoSrc?: string; subLine?: string }): React.ReactElement | null` — right-aligned business name/logo block for use inside a `@react-pdf/renderer` document. Returns `null` if neither `name` nor `logoSrc` is provided.

```tsx
import { Document, Page } from "@react-pdf/renderer";
import { PdfHeaderIdentity } from "@epicscrum/document-engine/pdf";

function InvoicePdf() {
  return (
    <Document>
      <Page size="A4">
        <PdfHeaderIdentity name="Acme Ltd" subLine="VAT 123456789" logoSrc="/logo.png" />
      </Page>
    </Document>
  );
}
```

## Choosing this package

If you're deciding whether this package (or a different shared package) fits your use case, see the [package selection guide](https://github.com/epicscrum/EpicScrum/blob/main/docs/package-selection-guide.md).

## Verification

This repo's `prepublishOnly` script runs all of the following; run them individually during development:

```sh
npm run typecheck   # tsc --noEmit
npm test             # vitest run
npm run build        # emits dist/esm, dist/cjs, dist/types
npm run smoke        # imports the built ESM entry point
```

All four must exit `0` before a release.

## License

UNLICENSED — internal use only.
