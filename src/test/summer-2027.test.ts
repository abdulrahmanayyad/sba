import { describe, it, expect } from "vitest";
import {
  summer2027Products,
  summer2027Summary,
  summer2027Fabrics,
  manufacturingJourney,
  targetMarkets,
} from "@/data/summer-2027-collection";

describe("Summer 2027 Collection — Data Integrity & Verification", () => {
  it("verifies exactly 100 total models exist", () => {
    expect(summer2027Products.length).toBe(100);
    expect(summer2027Summary.totalModels).toBe(100);
  });

  it("verifies exactly 50 women models (W-001 through W-050)", () => {
    const women = summer2027Products.filter((p) => p.gender === "women");
    expect(women.length).toBe(50);
    expect(summer2027Summary.womenModels).toBe(50);

    for (let i = 1; i <= 50; i++) {
      const expectedSku = `W-${String(i).padStart(3, "0")}`;
      const found = women.find((p) => p.sku === expectedSku);
      expect(found).toBeDefined();
      expect(found?.categoryAr).toBe("ملابس نسائية منزلية");
      expect(found?.gender).toBe("women");
    }
  });

  it("verifies exactly 50 kids models (K-001 through K-050)", () => {
    const kids = summer2027Products.filter((p) => p.gender === "kids");
    expect(kids.length).toBe(50);
    expect(summer2027Summary.kidsModels).toBe(50);

    for (let i = 1; i <= 50; i++) {
      const expectedSku = `K-${String(i).padStart(3, "0")}`;
      const found = kids.find((p) => p.sku === expectedSku);
      expect(found).toBeDefined();
      expect(found?.categoryAr).toBe("ملابس أطفال");
      expect(found?.gender).toBe("kids");
    }
  });

  it("verifies zero duplicate SKUs across the entire collection", () => {
    const skuSet = new Set<string>();
    summer2027Products.forEach((p) => {
      expect(skuSet.has(p.sku)).toBe(false);
      skuSet.add(p.sku);
    });
    expect(skuSet.size).toBe(100);
  });

  it("verifies 200 planned pieces per model and exactly 20,000 total pieces", () => {
    let totalPieces = 0;
    summer2027Products.forEach((p) => {
      expect(p.plannedQuantity).toBe(200);
      totalPieces += p.plannedQuantity;
    });
    expect(totalPieces).toBe(20000);
    expect(summer2027Summary.totalPieces).toBe(20000);
  });

  it("verifies all models have valid bilingual metadata and image paths", () => {
    summer2027Products.forEach((p) => {
      expect(p.nameAr.length).toBeGreaterThan(3);
      expect(p.nameEn.length).toBeGreaterThan(3);
      expect(p.typeAr.length).toBeGreaterThan(2);
      expect(p.typeEn.length).toBeGreaterThan(2);
      expect(p.fabricAr.length).toBeGreaterThan(2);
      expect(p.fabricEn.length).toBeGreaterThan(2);
      expect(p.image).toMatch(/^\/collections\/summer-2027\/concepts\/(w|k)-\d{3}-concept\.svg$/);
      expect(p.imageIsConcept).toBe(true);
    });
  });
});

describe("Summer 2027 Collection — Commercial Confidentiality & Data Leakage Protection", () => {
  it("ensures NO internal cost fields exist in the public product objects", () => {
    const forbiddenKeys = [
      "baseCost",
      "costPlus30",
      "wholesalePrice",
      "retailPrice",
      "fabricPrice",
      "fabricCost",
      "accessoriesCost",
      "cutAndSew",
      "finishingAndPacking",
      "industrialExpenses",
      "supplierName",
      "supplierPhone",
      "supplierAddress",
      "fabricSource",
      "fabricSourceAddress",
      "accessoriesSource",
      "accessoriesSourceAddress",
    ];

    summer2027Products.forEach((p) => {
      const keys = Object.keys(p);
      forbiddenKeys.forEach((fk) => {
        expect(keys).not.toContain(fk);
      });
    });
  });

  it("ensures NO supplier contact numbers or addresses leak in strings", () => {
    const serialized = JSON.stringify(summer2027Products);
    // Known suppliers from study docx
    expect(serialized).not.toContain("تكسلي");
    expect(serialized).not.toContain("النصر للأقمشة");
    expect(serialized).not.toContain("البرعي للأقمشة");
    expect(serialized).not.toContain("ريتال فاشون");
    expect(serialized).not.toContain("الحامدي للخردوات");
    expect(serialized).not.toContain("OXIDE LABEL");
    expect(serialized).not.toContain("Nile Button");
    // Known phone numbers
    expect(serialized).not.toContain("02 26982638");
    expect(serialized).not.toContain("01148800993");
    expect(serialized).not.toContain("01006234058");
    // Cost currency expressions
    expect(serialized).not.toContain("جنيه/متر");
  });
});

describe("Summer 2027 Collection — Sections & Structural Data", () => {
  it("verifies Section E contains all documented fabrics", () => {
    expect(summer2027Fabrics.length).toBeGreaterThanOrEqual(8);
    const fabricNames = summer2027Fabrics.map((f) => f.nameAr);
    expect(fabricNames).toContain("سنجل ليكرا قطن");
    expect(fabricNames).toContain("ستان أرماني");
    expect(fabricNames).toContain("سوفت مبرد فتلة 100");
    expect(fabricNames).toContain("قماش CY");
    expect(fabricNames).toContain("كتان إسباني وفرنساوي");
    expect(fabricNames).toContain("شيفون ناعم خفيف");
  });

  it("verifies Section F contains the 10-step manufacturing journey", () => {
    expect(manufacturingJourney.length).toBe(10);
    manufacturingJourney.forEach((step, idx) => {
      expect(step.step).toBe(idx + 1);
      expect(step.image.length).toBeGreaterThan(5);
      expect(step.titleAr.length).toBeGreaterThan(3);
      expect(step.titleEn.length).toBeGreaterThan(3);
    });
  });

  it("verifies Section G covers Egypt and Saudi Arabia with recommended and test channels", () => {
    expect(targetMarkets.length).toBe(2);
    const egypt = targetMarkets.find((m) => m.marketEn.includes("Egypt"));
    const saudi = targetMarkets.find((m) => m.marketEn.includes("Saudi"));

    expect(egypt).toBeDefined();
    expect(saudi).toBeDefined();

    expect(egypt?.channels.some((c) => c.type === "recommended")).toBe(true);
    expect(egypt?.channels.some((c) => c.type === "test")).toBe(true);
    expect(saudi?.channels.some((c) => c.type === "recommended")).toBe(true);
    expect(saudi?.channels.some((c) => c.type === "test")).toBe(true);
  });
});
