import type { StructureResolver } from "sanity/structure";

export const SINGLETONS = new Set(["siteSettings"]);

/** The Studio sidebar: Products first (edited most), then Collections, then Site settings. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("SARAYA")
    .items([
      S.documentTypeListItem("product").title("Products"),
      S.documentTypeListItem("collection").title("Collections"),
      S.divider(),
      S.listItem()
        .title("Site settings")
        .id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings").title("Site settings")),
    ]);
