import {
  addDays,
  dailyRangeProblem,
  earliestStart,
  latestEnd,
  MAX_DAILY_RANGE_DAYS,
  rangeLengthDays,
  todayInSaoPaulo,
} from './daily-range';

describe('intervalo do gráfico diário (regra da API: até 90 dias)', () => {
  const today = '2026-12-10';

  it('aceita até 90 dias contando o primeiro e o último', () => {
    expect(MAX_DAILY_RANGE_DAYS).toBe(90);
    expect(rangeLengthDays('2026-09-12', today)).toBe(90);
    expect(dailyRangeProblem('2026-09-12', today, today)).toBeNull();
    expect(dailyRangeProblem(today, today, today)).toBeNull();
  });

  it('recusa 91 dias ou mais', () => {
    expect(rangeLengthDays('2026-09-11', today)).toBe(91);
    expect(dailyRangeProblem('2026-09-11', today, today)).toBe('TOO_LONG');
  });

  it('recusa início depois do fim e datas futuras', () => {
    expect(dailyRangeProblem('2026-12-05', '2026-12-01', today)).toBe('ORDER');
    expect(dailyRangeProblem('2026-12-01', '2026-12-11', today)).toBe('FUTURE');
  });

  it('intervalo incompleto não é erro (o botão só fica desligado)', () => {
    expect(dailyRangeProblem('', today, today)).toBeNull();
    expect(dailyRangeProblem('2026-12-01', '', today)).toBeNull();
  });

  it('limites do seletor: início até 89 dias antes do fim; fim até 89 dias depois do início, sem passar de hoje', () => {
    expect(earliestStart(today)).toBe('2026-09-12');
    expect(latestEnd('2026-01-01', today)).toBe('2026-03-31');
    expect(latestEnd('2026-12-01', today)).toBe(today);
    expect(latestEnd('', today)).toBe(today);
  });

  it('soma dias atravessando o mês e o ano', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
  });

  it('"hoje" é o dia em São Paulo, não em UTC', () => {
    // 22h de 10/12 em São Paulo já é 11/12 em UTC
    expect(todayInSaoPaulo(new Date('2026-12-11T01:00:00Z'))).toBe('2026-12-10');
    expect(todayInSaoPaulo(new Date('2026-12-11T03:30:00Z'))).toBe('2026-12-11');
  });
});
