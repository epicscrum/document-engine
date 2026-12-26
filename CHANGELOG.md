# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- `.gitattributes`, `CODEOWNERS`, and this changelog as baseline repository metadata.
- `./package.json` subpath export for tooling that resolves package metadata directly.
- Provenance attestation on publish (`publishConfig.provenance`).

### Changed

- Rewrote `README.md` with install, usage, and verification instructions for both human and AI developers.

## [1.0.1] - initial release

### Fixed

- Explicit ESM `.js` extensions in internal imports and a dist smoke check added to `prepublishOnly`.

## [1.0.0] - initial release

### Added

- Shared PDF filename builders (`buildProvisionalPdfFilename`, `receiptPdfFileName`, `incomeStatementPdfFileName`, `formatFileDate`, `sanitizeFileNamePart`).
- Browser element print helper (`printElementDocument`).
- `@react-pdf/renderer` header identity component (`PdfHeaderIdentity`) under the `./pdf` subpath export.
