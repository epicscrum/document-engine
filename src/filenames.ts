const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

export const sanitizeFileNamePart = (value: string): string =>
  value
    .replace(/[\\/:*?"<>|]/g, "")
    .replace(/\s+/g, " ")
    .trim();

export const formatFileDate = (input: string | Date): string => {
  if (typeof input === "string") {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(input);
    if (m) return `${m[3]}-${MONTHS[Number(m[2]) - 1] ?? "???"}-${m[1]}`;
  }
  const d = typeof input === "string" ? new Date(input) : input;
  if (Number.isNaN(d.getTime())) return "Unknown-Date";
  const dd = String(d.getDate()).padStart(2, "0");
  return `${dd}-${MONTHS[d.getMonth()]}-${d.getFullYear()}`;
};

export interface ProvisionalPdfFilenameInput {
  readonly clientName: string;
  readonly docNumber: string;
  readonly isProvisional?: boolean;
  readonly provisionalLabel?: string;
  readonly date?: Date;
}

export function buildProvisionalPdfFilename(input: ProvisionalPdfFilenameInput): string {
  const safeClient = sanitizeFileNamePart(input.clientName || "") || "Walk-In Customer";
  const token = input.isProvisional ? (input.provisionalLabel || "PROVISIONAL") : input.docNumber;
  const d = input.date ?? new Date();
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${safeClient} - ${token} - ${dd}-${mm}-${yyyy}.pdf`;
}

export const receiptPdfFileName = (receipt: {
  client_name?: string;
  receipt_date: string;
}): string => {
  const client = sanitizeFileNamePart(receipt.client_name ?? "").replace(/ /g, "-");
  return `Receipt-${client || "Client"}-${formatFileDate(receipt.receipt_date)}.pdf`;
};

export const incomeStatementPdfFileName = (input: {
  organisationName?: string;
  periodLabel: string;
  basisLabel: string;
  issuedDate?: Date;
}): string => {
  const org = sanitizeFileNamePart(input.organisationName ?? "") || "Organisation";
  const period = sanitizeFileNamePart(input.periodLabel);
  const basis = sanitizeFileNamePart(input.basisLabel);
  return `Income Statement - ${org} (${period}, ${basis} Basis) - Issued ${formatFileDate(input.issuedDate ?? new Date())}.pdf`;
};
