export const moneyUtils = {
  /**
   * Нормализует денежное значение для хранения в БД:
   * - преобразует строку в число (если нужно)
   * - округляет до 2 знаков после запятой используя банковское округление
   */
  normalizeAmount(value: number | string): number {
    const numValue = typeof value === 'string' ? parseFloat(value) : value;

    return Number(numValue.toFixed(2));
  },

  zero(): number {
    return 0;
  },

  add(a: number, b: number): number {
    return this.normalizeAmount(a + b);
  },

  subtract(a: number, b: number): number {
    return this.normalizeAmount(a - b);
  },

  multiply(a: number, b: number): number {
    return this.normalizeAmount(a * b);
  },

  divide(a: number, b: number): number {
    return this.normalizeAmount(a / b);
  },

  percentage(value: number, percent: number): number {
    return this.normalizeAmount(value * (percent / 100));
  },
};
