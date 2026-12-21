import { Box, Button, Card, CardContent, Chip, Divider, Typography } from '@mui/material';
import type { ChipProps } from '@mui/material';
import { Download, FileText, WalletCards } from 'lucide-react';
import { formatMoney } from '../data/scenarios';
import type { Order, OrderScenario, PaymentViewStatus } from '../types';

const paymentConfig: Record<PaymentViewStatus, { label: string; color: ChipProps['color'] }> = {
  not_ready: { label: 'Счёт не выставлен', color: 'default' },
  unpaid: { label: 'Не оплачен', color: 'warning' },
  partially_paid: { label: 'Оплачено частично', color: 'warning' },
  awaiting: { label: 'Ожидается оплата', color: 'warning' },
  paid: { label: 'Оплачено полностью', color: 'success' },
};

export default function OrderSummary({ order, scenario }: { order: Order; scenario: OrderScenario }) {
  const payment = paymentConfig[scenario.paymentStatus];
  const isPartial = scenario.processedCount < order.totalCount;

  return (
    <Card>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="subtitle1">Стоимость и документы</Typography>
        <Box sx={{ mt: 2.5 }}>
          <Typography variant="body2" color="text.secondary">
            {isPartial ? 'Предварительный итог' : 'Итог по заявке'}
          </Typography>
          <Typography sx={{ mt: 0.5, fontSize: 30, lineHeight: 1.25, fontWeight: 700, letterSpacing: '-0.035em', fontVariantNumeric: 'tabular-nums' }}>
            {scenario.totalKopecks === null ? 'Уточняется' : formatMoney(scenario.totalKopecks)}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.75 }}>
            {scenario.totalKopecks === null
              ? 'Стоимость появится после подбора товаров'
              : isPartial
                ? `За ${scenario.processedCount} оценённых позиций. Оставшаяся позиция в итог не включена.`
                : `За все ${scenario.processedCount} позиций`}
          </Typography>
        </Box>

        <Divider sx={{ my: 2.5 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <WalletCards size={19} color="#667085" />
            <Typography variant="body2" sx={{ fontWeight: 600 }}>Оплата</Typography>
          </Box>
          <Chip label={payment.label} color={payment.color} />
        </Box>

        <Box sx={{ mt: 2.5, p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 2.5, bgcolor: 'grey.50' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            <Box sx={{ color: 'primary.dark', display: 'flex' }}><FileText size={20} /></Box>
            <Typography variant="subtitle2">
              {scenario.invoice ? `Счёт ${order.invoice.number}` : 'Счёт появится позже'}
            </Typography>
          </Box>
          {scenario.invoice ? (
            <Button
              component="a"
              href={scenario.invoice.url}
              download={scenario.invoice.filename}
              variant="contained"
              fullWidth
              startIcon={<Download size={18} />}
              sx={{ mt: 2 }}
            >
              Скачать
            </Button>
          ) : (
            <Button variant="outlined" fullWidth disabled sx={{ mt: 2 }}>
              Счёт пока не готов
            </Button>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
