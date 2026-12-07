export const HAIR_STYLES = [
  { id: "iluminado", label: "Loiro iluminado", serviceId: "loiros", edit: "Make the hair a luminous blonde with soft highlights, preserving hair color base, length and natural movement." },
  { id: "morena-mel", label: "Morena mel", serviceId: "morenas", edit: "Add warm honey highlights to the brown hair, preserving length, texture and natural movement." },
  { id: "liso", label: "Liso alinhado", serviceId: "progressiva", edit: "Make the hair perfectly straight, sleek and shiny, preserving hair color and length." },
  { id: "longo", label: "Longo", serviceId: "mega-hair", edit: "Visualize longer, fuller hair falling below the shoulders, preserving the original color and texture." },
  { id: "sem-frizz", label: "Sem frizz", serviceId: "botox", edit: "Remove frizz and reduce volume, keeping natural movement, color and length." },
  { id: "curto", label: "Curto", serviceId: "corte", edit: "Change only the hair to a flattering chin-length bob haircut." },
] as const;

export function hairStyle(id: string) { return HAIR_STYLES.find((style) => style.id === id); }

export function simulationGuidance(id: string) {
  if (id === "longo") return "Esta prévia ilustra comprimento e volume, não crescimento imediato. A Andressa pode orientar o mega hair e os cuidados com os fios na avaliação.";
  if (id === "liso") return "O alinhamento depende do histórico químico e da compatibilidade dos fios. A Andressa confirma o procedimento seguro na avaliação.";
  if (id === "curto") return "A Andressa adapta o corte ao caimento, textura dos fios e à sua rotina.";
  return "A Andressa avalia o histórico químico e a saúde dos fios antes de definir o procedimento.";
}
