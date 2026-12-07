import { describe, expect, it } from "vitest";
import {
  buildProvisionalPdfFilename,
  formatFileDate,
  incomeStatementPdfFileName,
  receiptPdfFileName,
  sanitizeFileNamePart,
} from "../src/index";

describe("@epicscrum/document-engine", () => {
  it("sanitizes illegal filename characters", () => {
    expect(sanitizeFileNamePart('Acme / Pty: "Ltd"?')).toBe("Acme Pty Ltd");
  });

  it("builds provisional and final PDF filenames", () => {
    const date = new Date(2026, 7, 31);
    expect(
      buildProvisionalPdfFilename({
        clientName: "Acme Printers",
        docNumber: "INV-2026-0042",
        isProvisional: true,
        provisionalLabel: "PROVISIONAL-QUOTE",
        date,
      })
    ).toBe("Acme Printers - PROVISIONAL-QUOTE - 31-08-2026.pdf");

    expect(
      buildProvisionalPdfFilename({
        clientName: "Acme Printers",
        docNumber: "INV-2026-0042",
        date,
      })
    ).toBe("Acme Printers - INV-2026-0042 - 31-08-2026.pdf");
  });

  it("formats receipt and income statement filenames", () => {
    expect(formatFileDate("2026-11-03")).toBe("03-Nov-2026");
    expect(receiptPdfFileName({ client_name: "Acme Co", receipt_date: "2026-11-03" })).toBe(
      "Receipt-Acme-Co-03-Nov-2026.pdf"
    );
    expect(
      incomeStatementPdfFileName({
        organisationName: "HomeInvestor",
        periodLabel: "FY 2026",
        basisLabel: "Accrual",
        issuedDate: new Date(2026, 10, 3),
      })
    ).toBe("Income Statement - HomeInvestor (FY 2026, Accrual Basis) - Issued 03-Nov-2026.pdf");
  });
});
