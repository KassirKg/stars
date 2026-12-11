export const orderKeys = {
  all: ['order'] as const,
  status: (locale: string, orderNumber: string) =>
    [...orderKeys.all, 'status', locale, orderNumber] as const,
};
