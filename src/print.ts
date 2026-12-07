export function printElementDocument(elementId: string, title: string): boolean {
  if (typeof document === "undefined" || typeof window === "undefined") return false;
  const printContent = document.getElementById(elementId);
  if (!printContent) return false;

  const styles = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'))
    .map((style) => style.outerHTML)
    .join("\n");

  const printWindow = window.open("", "", "height=800,width=1000");
  if (!printWindow) return false;

  printWindow.document.write(`
    <html>
      <head>
        <title>${title}</title>
        ${styles}
        <script>
          window.onload = function() {
            setTimeout(() => { window.print(); }, 500);
            window.onafterprint = function() { window.close(); }
          }
        </script>
      </head>
      <body style="background-color: white !important;">
        ${printContent.innerHTML}
      </body>
    </html>
  `);
  printWindow.document.close();
  return true;
}
