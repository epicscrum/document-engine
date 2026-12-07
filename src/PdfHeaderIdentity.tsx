/**
 * 🏛️ CodeSentry | PDF header identity block (EPIC-VARIOUS-011 Task 14)
 * FILEPATH: src/components/documents/shared/PdfHeaderIdentity.pdf.tsx
 *
 * Top-right block shared by the Income Statement and Payment Receipt PDFs: the
 * business name and logo together, right-aligned, with an optional sub-line
 * (e.g. VAT number). The document title/meta sit top-left under the accent bar.
 */
import { Image, StyleSheet, Text, View } from "@react-pdf/renderer";
import * as React from "react";

const s = StyleSheet.create({
  wrap: { flexDirection: "row", alignItems: "center", maxWidth: "55%" },
  text: { alignItems: "flex-end" },
  name: { fontSize: 11, fontFamily: "Helvetica-Bold", textAlign: "right" },
  sub: { fontSize: 8, color: "#64748b", marginTop: 2, textAlign: "right" },
  logo: { height: 36, maxWidth: 120, objectFit: "contain", marginLeft: 8 },
});

export function PdfHeaderIdentity(props: {
  name?: string;
  logoSrc?: string;
  subLine?: string;
}): React.ReactElement | null {
  const { name, logoSrc, subLine } = props;
  if (!name && !logoSrc) return null;
  return (
    <View style={s.wrap}>
      <View style={s.text}>
        {name ? <Text style={s.name}>{name}</Text> : null}
        {subLine ? <Text style={s.sub}>{subLine}</Text> : null}
      </View>
      {logoSrc ? <Image src={logoSrc} style={s.logo} /> : null}
    </View>
  );
}
