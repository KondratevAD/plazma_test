import orderData from './order.json';
import type { Order, OrderItem, OrderScenario, ScenarioId } from '../types';

export const order = orderData as Order;

export const scenarioOptions: { id: ScenarioId; label: string }[] = [
  { id: 'received', label: 'Заявка получена' },
  { id: 'matching', label: 'Подбор товаров · 9 из 10' },
  { id: 'ready', label: 'Подбор товара полностью' },
  { id: 'paid_full', label: 'Оплачено полностью' },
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

const matchedLastItem: OrderItem = {
  id: 10,
  clientName: 'Тройник DN160/110 45°',
  supplierName: 'Тройник ПВХ редукционный для наружной канализации DN160/110, 45°',
  supplierSku: 'DEMO-010',
  quantity: 4,
  unit: 'шт.',
  unitPriceKopecks: 245000,
  lineTotalKopecks: 980000,
  shippingEta: '5-7 рабочих дней после оплаты',
  status: 'matched',
};

const fullInvoice = { url: '/materials/invoice-full-demo.pdf', filename: 'invoice-full-demo.pdf' };

export function getScenario(id: ScenarioId): OrderScenario {
  const items = id === 'received'
    ? order.items.map(pendingItem)
    : id === 'ready' || id === 'paid_full'
      ? [...order.items.slice(0, 9), matchedLastItem]
      : order.items;
  const matchedItems = items.filter((item) => item.status === 'matched');
  const totalKopecks = matchedItems.length
    ? matchedItems.reduce((sum, item) => sum + (item.lineTotalKopecks ?? 0), 0)
    : null;

  const content = {
    received: {
      title: 'Заявка получена',
      statusLabel: 'Заявка получена',
      description: 'Мы зарегистрировали заявку. Менеджер проверит состав и начнёт подбирать товары поставщиков.',
      nextAction: null,
      paymentStatus: 'not_ready',
      invoice: null,
      activeStep: 0,
    },
    matching: {
      title: 'Подбираем товары',
      statusLabel: 'Подбор товаров',
      description: 'По 9 из 10 позиций уже есть предложения. Оставшаяся позиция ещё в работе.',
      nextAction: 'Итог может измениться после завершения подбора.',
      paymentStatus: 'not_ready',
      invoice: null,
      activeStep: 1,
    },
    ready: {
      title: 'Ожидается оплата',
      statusLabel: 'Ожидается оплата',
      description: 'Все 10 позиций подобраны. Проверьте предложение, стоимость и сроки отгрузки.',
      nextAction: 'Счёт на полный заказ готов.',
      paymentStatus: 'awaiting',
      invoice: fullInvoice,
      activeStep: 2,
    },
    paid_full: {
      title: 'Заказ подтверждён',
      statusLabel: 'Заказ подтверждён',
      description: 'Все 10 позиций подобраны и оплачены. Заказ подтверждён.',
      nextAction: 'Мы готовим заказ к отгрузке.',
      paymentStatus: 'paid',
      invoice: fullInvoice,
      activeStep: 3,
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
