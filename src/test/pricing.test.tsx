import { describe, expect, it } from "vitest";
import { PRICE_LABEL, SALON, SERVICE_DURATIONS, SERVICES, STUDIO_D_QUESTIONS, nextOpenDays, photoRequired, priceFor, slotsFor, visibleQuestions } from "@/lib/salon";

const svc = (id: string) => SERVICES.find((s) => s.id === id)!;

describe("Studio D — sem preços publicados", () => {
  it("tem os 9 serviços do Studio D", () => {
    expect(SERVICES.map((s) => s.id)).toEqual([
      "loiros", "morenas", "progressiva", "mega-hair", "botox", "corte", "sobrancelhas", "micro-labial", "penteado-make",
    ]);
  });
  it("nenhum serviço tem preço: priceFor é 0 e o rótulo é Consultar valor", () => {
    for (const s of SERVICES) {
      expect(s.price).toBe(0);
      expect(priceFor(s, {}).price).toBe(0);
    }
    expect(PRICE_LABEL).toBe("Consultar valor");
  });
  it("durações placeholder vêm do SERVICE_DURATIONS", () => {
    expect(SERVICE_DURATIONS).toEqual({
      loiros: 180, morenas: 180, progressiva: 150, "mega-hair": 180, botox: 90,
      corte: 60, sobrancelhas: 90, "micro-labial": 90, "penteado-make": 120,
    });
    for (const s of SERVICES) expect(s.duration).toBe(SERVICE_DURATIONS[s.id]);
    expect(priceFor(svc("loiros"), {}).duration).toBe(180);
    expect(priceFor(svc("corte"), {}).duration).toBe(60);
  });
  it("salão é o Studio D, da Andressa", () => {
    expect(SALON.name).toBe("Studio D Cabelos");
    expect(SALON.founder).toBe("Andressa de Cascia Miranda");
    expect(SALON.address).toContain("Av. dos Ourives, 273-A");
  });
});

describe("Studio D — perguntas de anamnese", () => {
  it("objetivo é a primeira pergunta de loiros, morenas, progressiva, mega-hair e sobrancelhas", () => {
    for (const id of ["loiros", "morenas", "progressiva", "mega-hair", "sobrancelhas"]) {
      expect(visibleQuestions(svc(id), {}).map((q) => q.id)[0]).toBe("objetivo");
    }
    expect(visibleQuestions(svc("botox"), {}).map((q) => q.id)).toEqual(["estado_fios"]);
    expect(visibleQuestions(svc("corte"), {})).toEqual([]);
    expect(visibleQuestions(svc("penteado-make"), {})).toEqual([]);
  });
  it("progressiva pergunta sobre alisante anterior, último alisamento e química", () => {
    const ids = visibleQuestions(svc("progressiva"), {}).map((q) => q.id);
    expect(ids).toEqual(["objetivo", "alisante_antes", "ultimo_alisamento", "quimica_recente", "teste_mecha", "comprimento", "chapinha", "estado_fios"]);
  });
  it("mega hair pergunta volume e micro pergunta sobre micropigmentação anterior", () => {
    expect(visibleQuestions(svc("mega-hair"), {}).map((q) => q.id)).toContain("mega_volume");
    expect(visibleQuestions(svc("micro-labial"), {}).map((q) => q.id)).toEqual(["micro_antes"]);
    expect(visibleQuestions(svc("sobrancelhas"), {}).map((q) => q.id)).toContain("micro_antes");
  });
  it("tom só aparece em loiros e morenas", () => {
    expect(STUDIO_D_QUESTIONS.find((q) => q.id === "tom")!.services).toEqual(["loiros", "morenas"]);
    expect(visibleQuestions(svc("progressiva"), {}).map((q) => q.id)).not.toContain("tom");
  });
  it("nenhuma pergunta exige foto obrigatória", () => {
    for (const s of SERVICES) expect(photoRequired(s, {})).toBe(false);
  });
});

describe("Studio D — agenda ter–sáb 9h–19h", () => {
  it("abre terça a sábado e fecha domingo e segunda", () => {
    const days = nextOpenDays(10, new Date(2026, 10, 9, 9, 0)); // segunda 09/11
    expect(days[0]!.getDay()).toBe(2); // terça
    expect(days.every((d) => d.getDay() !== 0 && d.getDay() !== 1)).toBe(true);
  });
  it("grade do dia vai das 9h às 19h30", () => {
    const slots = slotsFor(new Date(2026, 10, 10), [], 30, new Date(2026, 10, 10, 8, 0));
    expect(slots[0]!.time).toBe("09:00");
    expect(slots.at(-1)!.time).toBe("19:30");
    expect(slots.find((s) => s.time === "08:00")).toBeUndefined();
  });
});
