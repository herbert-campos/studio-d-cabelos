/**
 * Relatório local de erros de runtime (console). O Studio D não envia
 * erros para nenhum serviço externo: o erro só é registrado no console
 * do navegador/servidor para depuração.
 */
export function reportError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof console !== "undefined") {
    console.error("[Studio D] erro capturado", error, context);
  }
}
