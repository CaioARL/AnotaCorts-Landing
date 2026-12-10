/**
 * Regras do intervalo do gráfico diário, iguais às da API (`MetricsService.getLandingMetrics`): até 90 dias
 * contando o primeiro e o último, início antes do fim e nada depois de hoje. "Hoje" é o dia em São Paulo,
 * como no servidor: com o dia em UTC, à noite a página já estaria no dia seguinte e mandaria uma data futura.
 */
export const MAX_DAILY_RANGE_DAYS = 90;

const METRICS_TIME_ZONE = 'America/Sao_Paulo';

export type DailyRangeProblem = 'FUTURE' | 'ORDER' | 'TOO_LONG';

/** Data de hoje (yyyy-MM-dd) no fuso de São Paulo. */
export function todayInSaoPaulo(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: METRICS_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

function toUtcMs(isoDate: string): number {
  const [year, month, day] = isoDate.split('-').map((part) => Number.parseInt(part, 10));
  return Date.UTC(year, month - 1, day);
}

/** Soma dias a uma data yyyy-MM-dd (negativo volta). */
export function addDays(isoDate: string, days: number): string {
  return new Date(toUtcMs(isoDate) + days * 86_400_000).toISOString().slice(0, 10);
}

/** Quantos dias o intervalo cobre, contando o primeiro e o último. */
export function rangeLengthDays(start: string, end: string): number {
  return Math.round((toUtcMs(end) - toUtcMs(start)) / 86_400_000) + 1;
}

/** O que a API recusaria neste intervalo (null = válido ou ainda incompleto). */
export function dailyRangeProblem(
  start: string,
  end: string,
  today: string,
): DailyRangeProblem | null {
  if (!start || !end) return null;
  if (start > today || end > today) return 'FUTURE';
  if (start > end) return 'ORDER';
  if (rangeLengthDays(start, end) > MAX_DAILY_RANGE_DAYS) return 'TOO_LONG';
  return null;
}

/** Início mais antigo que o seletor aceita para o fim escolhido. */
export function earliestStart(end: string): string {
  return addDays(end, -(MAX_DAILY_RANGE_DAYS - 1));
}

/** Fim mais recente que o seletor aceita para o início escolhido (nunca depois de hoje). */
export function latestEnd(start: string, today: string): string {
  if (!start) return today;
  const limit = addDays(start, MAX_DAILY_RANGE_DAYS - 1);
  return limit < today ? limit : today;
}
