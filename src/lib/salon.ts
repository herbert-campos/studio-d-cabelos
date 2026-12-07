import loiraFrente from "@/assets/studio-d/loira-frente.jpg";
import morenaBrunette from "@/assets/studio-d/morena-brunette.jpg";
import loiraLisa from "@/assets/studio-d/loira-lisa.jpg";
import loiroLongo from "@/assets/studio-d/loiro-longo.jpg";
import loiraOndulada from "@/assets/studio-d/loira-ondulada-1.jpg";
import loiraEspelho from "@/assets/studio-d/loira-espelho.jpg";
import microSobrancelha from "@/assets/studio-d/micro-sobrancelha.jpg";
import microLabial from "@/assets/studio-d/micro-labial.jpg";
import penteadoMake from "@/assets/studio-d/penteado-make.jpg";
import antesAcobreado from "@/assets/studio-d/antes-acobreado.jpg";
import donaStudioD from "@/assets/studio-d/dona-studio-d.jpg";
import retratoPerfil from "@/assets/studio-d/retrato-perfil.jpg";
import retratoDestaque from "@/assets/studio-d/retrato-destaque.jpg";

export type HairLength = "Curto" | "Médio" | "Longo" | "Extra longo";

/** `when`: a pergunta só aparece se outra resposta estiver entre os valores. */
export type Question = { id: string; label: string; options: string[]; when?: Record<string, string[]> };

type Answers = Record<string, string | null | undefined>;

export type Service = {
  id: string;
  name: string;
  category: string;
  short: string;
  highlights?: string[];
  image: string;
  duration: number; // minutos (base) — PLACEHOLDER: confirmar com a Andressa
  price: number; // sempre 0: o Studio D não publica preços ("Consultar valor")
  questions?: Question[];
  askPhoto?: boolean;
  /** Foto obrigatória conforme as respostas. */
  photoRequired?: (a: Answers) => boolean;
};

export const WHATSAPP_NUMBER = "5511944216515";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const INSTAGRAM_HANDLE = "studiodcabelos";
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}`;

export const SALON = {
  name: "Studio D Cabelos",
  concept: "Loiros e morenas com 20 anos de cuidado em cada fio.",
  city: "São Paulo — SP",
  founder: "Andressa de Cascia Miranda",
  founderRole: "20 anos de experiência · Loiros, morenas iluminadas, mega hair e micropigmentação",
  address: "Av. dos Ourives, 273-A · Jardim São Savério · São Paulo — SP",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Av.+dos+Ourives,+273-A,+Jardim+S%C3%A3o+Sav%C3%A9rio,+S%C3%A3o+Paulo+-+SP",
  whatsapp: WHATSAPP_URL,
  instagram: INSTAGRAM_URL,
  team: [{ name: "Andressa de Cascia Miranda", role: "Fundadora do Studio D Cabelos · 20 anos de experiência" }],
};

/** O Studio D não publica preços: o valor de cada serviço é consultado com a Andressa na avaliação. */
export const PRICE_NOTE =
  "Os valores são combinados com a Andressa na avaliação — o Studio D não publica preços no site: cada serviço tem o valor consultado.";
export const PRICE_LABEL = "Consultar valor";

/** Horário de funcionamento — PLACEHOLDER: confirmar com a Andressa (ter–sáb 9h–19h é uma suposição). */
export const HOURS_NOTE = "Terça a sábado, das 9h às 19h (horário a confirmar com a Andressa).";

/** Durações por serviço (min) — PLACEHOLDER: confirmar com a Andressa. */
export const SERVICE_DURATIONS: Record<string, number> = {
  loiros: 180,
  morenas: 180,
  progressiva: 150,
  "mega-hair": 180,
  botox: 90,
  corte: 60,
  sobrancelhas: 90,
  "micro-labial": 90,
  "penteado-make": 120,
};

/* ---------- Perguntas de anamnese (STUDIO_D_QUESTIONS) ---------- */
/** Cada pergunta lista os serviços em que aparece. O assistente e o agendamento usam esta lista. */
export type StudioDQuestion = Question & { services: string[] };

export const STUDIO_D_QUESTIONS: StudioDQuestion[] = [
  {
    id: "objetivo",
    label: "Qual é o seu objetivo hoje no Studio D?",
    options: ["Loiro iluminado", "Morena iluminada", "Progressiva sem formol", "Mega hair", "Sobrancelhas ou micro labial", "Ainda não sei"],
    services: ["loiros", "morenas", "progressiva", "mega-hair", "sobrancelhas"],
  },
  {
    id: "alisante_antes",
    label: "Você já fez progressiva ou alisante antes?",
    options: ["Nunca fiz", "Já fiz, uma vez", "Faço com frequência"],
    services: ["progressiva"],
  },
  {
    id: "ultimo_alisamento",
    label: "Há quanto tempo foi seu último alisamento ou química?",
    options: ["Menos de 3 meses", "De 3 a 6 meses", "Mais de 6 meses", "Nunca fiz química"],
    services: ["progressiva"],
  },
  {
    id: "quimica_recente",
    label: "Seu cabelo tem coloração ou descoloração nos últimos 6 meses?",
    options: ["Não, cabelo natural", "Coloração", "Descoloração / mechas", "Coloração e descoloração"],
    services: ["loiros", "morenas", "progressiva"],
  },
  {
    id: "teste_mecha",
    label: "Você já fez teste de mecha?",
    options: ["Sim, e deu certo", "Sim, mas não deu certo", "Ainda não fiz"],
    services: ["loiros", "morenas", "progressiva"],
  },
  {
    id: "comprimento",
    label: "Qual é o comprimento atual do seu cabelo?",
    options: ["Curto", "Médio", "Longo", "Extra longo"],
    services: ["loiros", "morenas", "progressiva", "mega-hair"],
  },
  {
    id: "chapinha",
    label: "Você usa chapinha ou secador com frequência?",
    options: ["Todos os dias", "Algumas vezes por semana", "Raramente", "Nunca"],
    services: ["loiros", "progressiva", "mega-hair"],
  },
  {
    id: "tom",
    label: "Qual tom você deseja ou é manutenção?",
    options: ["Loiro iluminado", "Loiro pérola / ice blonde", "Morena iluminada mel", "Morena acobreada", "Manutenção do meu tom atual", "Ainda não sei"],
    services: ["loiros", "morenas"],
  },
  {
    id: "estado_fios",
    label: "Como estão seus fios hoje?",
    options: ["Saudáveis", "Ressecados", "Quebradiços", "Com queda"],
    services: ["loiros", "morenas", "progressiva", "botox", "mega-hair"],
  },
  {
    id: "mega_volume",
    label: "Para o mega hair: qual volume e comprimento você deseja?",
    options: ["Volume natural", "Volume e comprimento", "Só comprimento", "Ainda não sei"],
    services: ["mega-hair"],
  },
  {
    id: "micro_antes",
    label: "Para sobrancelhas ou micro labial: você já fez micropigmentação antes?",
    options: ["Nunca fiz", "Já fiz, uma vez", "Faço manutenção"],
    services: ["sobrancelhas", "micro-labial"],
  },
];

function questionsFor(serviceId: string): Question[] {
  return STUDIO_D_QUESTIONS.filter((q) => q.services.includes(serviceId)).map(({ services: _s, ...q }) => q);
}

/** Rótulos legíveis das respostas para a ficha da cliente. */
export const ANSWER_LABELS: Record<string, string> = {
  objetivo: "Objetivo",
  alisante_antes: "Progressiva/alisante antes",
  ultimo_alisamento: "Último alisamento/química",
  quimica_recente: "Coloração/descoloração (6 meses)",
  teste_mecha: "Teste de mecha",
  comprimento: "Comprimento",
  chapinha: "Chapinha/secador",
  tom: "Tom desejado",
  estado_fios: "Estado dos fios",
  mega_volume: "Mega hair — volume/comprimento",
  micro_antes: "Micropigmentação antes",
};

export const CATEGORIES = ["Loiros e Morenas", "Alisamento e Tratamento", "Mega Hair", "Micropigmentação", "Corte e Finalização"] as const;

export const SERVICES: Service[] = [
  {
    id: "loiros",
    name: "Loiros",
    category: "Loiros e Morenas",
    short: "Loiro iluminado, pérola e ice blonde, personalizado para o seu tom de pele.",
    highlights: ["Loiro iluminado", "Pérola e ice blonde", "Personalizado para seu tom de pele"],
    image: loiraFrente,
    duration: SERVICE_DURATIONS["loiros"]!,
    price: 0,
    questions: questionsFor("loiros"),
    askPhoto: true,
  },
  {
    id: "morenas",
    name: "Morenas Iluminadas",
    category: "Loiros e Morenas",
    short: "Morena iluminada em tons de mel e acobreado.",
    highlights: ["Tons de mel", "Acobreado", "Iluminação personalizada"],
    image: morenaBrunette,
    duration: SERVICE_DURATIONS["morenas"]!,
    price: 0,
    questions: questionsFor("morenas"),
    askPhoto: true,
  },
  {
    id: "progressiva",
    name: "Progressiva sem Formol",
    category: "Alisamento e Tratamento",
    short: "Alisamento sem formol, com brilho, alinhamento e redução de volume e frizz.",
    highlights: ["Sem formol", "Brilho e alinhamento", "Redução de volume e frizz"],
    image: loiraLisa,
    duration: SERVICE_DURATIONS["progressiva"]!,
    price: 0,
    questions: questionsFor("progressiva"),
    askPhoto: true,
  },
  {
    id: "mega-hair",
    name: "Mega Hair",
    category: "Mega Hair",
    short: "Alongamento com volume e naturalidade.",
    highlights: ["Volume e naturalidade", "Alongamento"],
    image: loiroLongo,
    duration: SERVICE_DURATIONS["mega-hair"]!,
    price: 0,
    questions: questionsFor("mega-hair"),
    askPhoto: true,
  },
  {
    id: "botox",
    name: "Botox Capilar",
    category: "Alisamento e Tratamento",
    short: "Tratamento profundo para recuperar brilho, maciez e saúde dos fios.",
    highlights: ["Brilho e maciez", "Recuperação dos fios"],
    image: loiraOndulada,
    duration: SERVICE_DURATIONS["botox"]!,
    price: 0,
    questions: questionsFor("botox"),
  },
  {
    id: "corte",
    name: "Corte e Retoque",
    category: "Corte e Finalização",
    short: "Corte e retoque para manter o formato, o movimento e o brilho.",
    highlights: ["Formato e movimento", "Brilho"],
    image: loiraEspelho,
    duration: SERVICE_DURATIONS["corte"]!,
    price: 0,
    questions: questionsFor("corte"),
  },
  {
    id: "sobrancelhas",
    name: "Micropigmentação de Sobrancelhas",
    category: "Micropigmentação",
    short: "Microblading para sobrancelhas definidas e naturais.",
    highlights: ["Microblading", "Definidas e naturais"],
    image: microSobrancelha,
    duration: SERVICE_DURATIONS["sobrancelhas"]!,
    price: 0,
    questions: questionsFor("sobrancelhas"),
  },
  {
    id: "micro-labial",
    name: "Micro Labial",
    category: "Micropigmentação",
    short: "Micropigmentação labial para lábios com cor e contorno.",
    highlights: ["Cor e contorno"],
    image: microLabial,
    duration: SERVICE_DURATIONS["micro-labial"]!,
    price: 0,
    questions: questionsFor("micro-labial"),
  },
  {
    id: "penteado-make",
    name: "Penteado e Make",
    category: "Corte e Finalização",
    short: "Penteado e maquiagem para festas e ocasiões especiais.",
    highlights: ["Festas e ocasiões especiais"],
    image: penteadoMake,
    duration: SERVICE_DURATIONS["penteado-make"]!,
    price: 0,
    questions: questionsFor("penteado-make"),
  },
];

/** Perguntas visíveis para as respostas atuais. */
export function visibleQuestions(s: Service, a: Answers) {
  return (s.questions ?? []).filter((q) => !q.when || Object.entries(q.when).every(([k, v]) => v.includes(a[k] ?? "")));
}

/** Mantém só as respostas das perguntas visíveis. */
export function cleanAnswers(s: Service, a: Record<string, string>) {
  const ids = new Set(visibleQuestions(s, a).map((q) => q.id));
  return Object.fromEntries(Object.entries(a).filter(([k]) => ids.has(k)));
}

export function photoRequired(s: Service, a: Answers) {
  return s.photoRequired?.(a) ?? false;
}

export const GALLERY = [
  { src: loiraFrente, alt: "Loiro iluminado — resultado no Studio D", label: "Loiro iluminado" },
  { src: loiroLongo, alt: "Loiro longo com brilho", label: "Loiro longo" },
  { src: morenaBrunette, alt: "Morena iluminada em tons de mel", label: "Morena iluminada" },
  { src: loiraOndulada, alt: "Loiro ondulado com movimento", label: "Loiro ondulado" },
  { src: antesAcobreado, alt: "Antes — cabelo acobreado", label: "Antes" },
  { src: microSobrancelha, alt: "Micropigmentação de sobrancelhas", label: "Micropigmentação" },
  { src: loiraEspelho, alt: "Loira no espelho do Studio D", label: "No espelho" },
  { src: loiraLisa, alt: "Cabelo liso com brilho", label: "Liso com brilho" },
];

export const PHOTOS = {
  retratoPerfil,
  retratoDestaque,
  dona: donaStudioD,
  loiraFrente,
  loiroLongo,
  morenaBrunette,
  microSobrancelha,
  antesAcobreado,
  loiraLisa,
  loiraEspelho,
  loiraOndulada,
};

/** O Studio D não publica preços: todo serviço vale 0 no sistema e mostra "Consultar valor". */
export function priceFor(s: Service, _answers?: Answers | string | null) {
  return { price: 0, duration: s.duration };
}

export function fromPrice(s: Service) {
  return s.price;
}

export const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
export const dur = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, "0") : ""}` : `${m}min`);

/** Link do WhatsApp do Studio D, com mensagem pronta opcional. */
export function waLink(text?: string) {
  return text ? `${WHATSAPP_URL}?text=${encodeURIComponent(text)}` : WHATSAPP_URL;
}

/** Próximos dias com agenda (terça a sábado). */
/** Hora atual no fuso do salão (São Paulo), como Date com campos locais. */
export function salonNow(base = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(base).map((x) => [x.type, x.value]),
  );
  return new Date(Number(p["year"]), Number(p["month"]) - 1, Number(p["day"]), Number(p["hour"]), Number(p["minute"]));
}

export function nextOpenDays(count = 10, now = salonNow()) {
  const days: Date[] = [];
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  // Hoje entra se for terça a sábado e ainda houver horário livre.
  if (d.getDay() !== 0 && d.getDay() !== 1 && slotsFor(d, [], 30, now).some((s) => s.free)) days.push(new Date(d));
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    const wd = d.getDay();
    if (wd !== 0 && wd !== 1) days.push(new Date(d));
  }
  return days;
}

/** Horário já reservado (pedido não cancelado). */
export type Busy = { time: string; duration: number };

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};

/**
 * Horários do dia (ter–sáb, 9h–19h — PLACEHOLDER, confirmar com a Andressa).
 * Todos ficam livres, exceto os que colidem com um atendimento já reservado
 * (considerando a duração de ambos).
 */
export function slotsFor(date: Date, busy: Busy[] = [], duration = 30, now = salonNow()) {
  const isToday = isoDate(date) === isoDate(now);
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const start = 9;
  const end = 19;
  const out: { time: string; free: boolean }[] = [];
  for (let h = start; h <= end; h++) {
    for (const m of [0, 30]) {
      const time = `${String(h).padStart(2, "0")}:${m ? "30" : "00"}`;
      const s = toMin(time);
      const e = s + Math.max(30, duration);
      const clash = busy.some((b) => {
        const bs = toMin(b.time);
        return s < bs + Math.max(30, b.duration) && bs < e;
      });
      const past = isToday && s <= nowMin;
      out.push({ time, free: !clash && !past });
    }
  }
  return out;
}

export const isoDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export function salonKnowledge() {
  const svc = SERVICES.map((s) => {
    const q = s.questions?.map((x) => `${x.id} — ${x.label}: ${x.options.join(" / ")}`).join("; ");
    return `- [${s.category}] ${s.name} [id: ${s.id}] — ${s.short} Duração ~${dur(s.duration)}. Valor: CONSULTAR com a Andressa (nunca informe ou estime preços). Perguntas (respostas com estes ids e textos exatos): ${q ?? "nenhuma"}.`;
  }).join("\n");
  return `SALÃO: ${SALON.name} — ${SALON.concept}
Profissional: ${SALON.founder}, ${SALON.founderRole}.
Endereço: ${SALON.address}. Instagram: @${INSTAGRAM_HANDLE}. WhatsApp: ${WHATSAPP_NUMBER} (${WHATSAPP_URL}).
Horário de funcionamento: ${HOURS_NOTE}
Sobre: O Studio D Cabelos tem 20 anos transformando cabelos em São Paulo. Loiros iluminados, morenas em tons de mel e acobreado, mega hair e micropigmentação: cada atendimento começa com uma avaliação do seu fio, para um resultado bonito, saudável e só seu.
SERVIÇOS (todos com valor a consultar — NUNCA informe, estime ou invente preços; diga que o valor é combinado com a Andressa na avaliação):
${svc}
${PRICE_NOTE}
Informações que você NÃO tem (não invente): depoimentos, promoções, formas de pagamento. Para isso, oriente a falar com a Andressa pelo WhatsApp.`;
}
