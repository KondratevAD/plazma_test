import orderData from './order.json';
import type { Order, OrderItem, OrderScenario, ScenarioId } from '../types';

export const order = orderData as Order;

export const scenarioOptions: { id: ScenarioId; label: string }[] = [
  { id: 'received', label: 'Заявка получена' },
  { id: 'matching', label: 'Подбор товаров · 9 из 10' },
  { id: 'paid', label: 'Оплата получена' },
];

const pendingItem = (item: OrderItem): OrderItem => ({
  ...item,
  supplierName: null,
  supplierSku: null,
  unitPriceKopecks: null,
  lineTotalKopecks: null,
  shippingEta: null,
  status: 'pending',
});

export function getScenario(id: ScenarioId): OrderScenario {
  const items = id === 'received' ? order.items.map(pendingItem) : order.items;
  const matchedItems = items.filter((item) => item.status === 'matched');
  const totalKopecks = matchedItems.length
    ? matchedItems.reduce((sum, item) => sum + (item.lineTotalKopecks ?? 0), 0)
    : null;

  const content = {
    received: {
      title: 'Заявка получена',
      statusLabel: 'Заявка получена',
      description: 'Мы зарегистрировали заявку. Менеджер проверит состав и начнёт подбирать товары поставщиков.',
      nextAction: 'Действий от вас пока не требуется.',
      paymentStatus: 'not_ready',
      invoiceAvailable: false,
      activeStep: 0,
    },
    matching: {
      title: 'Подбираем товары',
      statusLabel: 'Подбор товаров',
      description: 'По 9 из 10 позиций уже есть предложения. Оставшаяся позиция ещё в работе.',
      nextAction: 'Счёт на подобранные позиции уже доступен. Итог может измениться после завершения подбора.',
      paymentStatus: 'unpaid',
      invoiceAvailable: true,
      activeStep: 1,
    },
    paid: {
      title: 'Оплата получена',
      statusLabel: 'Подбор товаров',
      description: 'Оплата по счёту на 9 позиций отмечена. Мы продолжаем подбор оставшейся позиции.',
      nextAction: 'По оплате действий не требуется. Мы сообщим, когда все позиции будут подобраны.',
      paymentStatus: 'paid',
      invoiceAvailable: true,
      activeStep: 1,
    },
  } as const;

  return {
    id,
    label: scenarioOptions.find((option) => option.id === id)!.label,
    items,
    processedCount: matchedItems.length,
    totalKopecks,
    ...content[id],
  };
}

export function formatMoney(kopecks: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(kopecks / 100);
}
