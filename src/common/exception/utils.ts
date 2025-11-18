export function safeJSONStringify(value: object | string): string {
  try {
    if (typeof value === 'undefined') {
      return 'undefined';
    }

    return JSON.stringify(value);
  } catch (e) {
    return `<value of type ${typeof value} failed to stringify>`;
  }
}
