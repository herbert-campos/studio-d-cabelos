import { describe, expect, it } from "vitest";
import { HAIR_STYLES, hairStyle } from "@/lib/hair-styles";
import { SERVICES } from "@/lib/salon";

describe("hair transformation booking options", () => {
  it("offers iluminado, morena-mel, liso, longo, sem-frizz and curto options", () => {
    expect(HAIR_STYLES.map((item) => item.id)).toEqual(expect.arrayContaining(["iluminado", "morena-mel", "liso", "longo", "sem-frizz", "curto"]));
  });
  it("connects every style to an existing salon service", () => {
    for (const style of HAIR_STYLES) expect(SERVICES.some((service) => service.id === style.serviceId)).toBe(true);
  });
  it("maps short hair to cutting and straight hair to progressiva", () => {
    expect(hairStyle("curto")?.serviceId).toBe("corte");
    expect(hairStyle("liso")?.serviceId).toBe("progressiva");
  });
  it("maps long hair to mega hair", () => {
    expect(hairStyle("longo")?.serviceId).toBe("mega-hair");
  });
  it("maps iluminado to loiros and morena-mel to morenas", () => {
    expect(hairStyle("iluminado")?.serviceId).toBe("loiros");
    expect(hairStyle("morena-mel")?.serviceId).toBe("morenas");
  });
  it("rejects unknown transformation choices", () => {
    expect(hairStyle("invalid")).toBeUndefined();
  });
});
