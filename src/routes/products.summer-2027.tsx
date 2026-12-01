import { createFileRoute } from "@tanstack/react-router";
import { Summer2027CollectionPage } from "@/components/products/summer-2027/summer-2027-page";

export const Route = createFileRoute("/products/summer-2027")({
  head: () => ({
    meta: [
      { title: "Summer 2027 Collection — Women's Homewear & Kidswear | Sami Bin Ayyad Group" },
      {
        name: "description",
        content:
          "Explore Sami Bin Ayyad Group's Summer 2027 Collection: 100 curated apparel designs across women's homewear and kidswear, planned for 20,000 export pieces.",
      },
      { property: "og:title", content: "Summer 2027 Collection (100 Designs / 20,000 Pcs) — SBA Group" },
      {
        property: "og:description",
        content:
          "Official Summer 2027 apparel collection: 50 women's homewear styles & 50 kids' designs. Request commercial B2B wholesale quotations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Summer2027CollectionPage,
});
