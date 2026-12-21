import {
  Box, Card, Chip, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Typography,
} from '@mui/material';
import { Clock3, PackageCheck, Truck } from 'lucide-react';
import { formatMoney } from '../data/scenarios';
import type { OrderItem, OrderScenario } from '../types';

interface OrderItemsProps {
  scenario: OrderScenario;
  totalCount: number;
}

export default function OrderItems({ scenario, totalCount }: OrderItemsProps) {
  const isPartial = scenario.processedCount < totalCount;
  const matchedLabel = scenario.id === 'paid_partial' || scenario.id === 'paid_full' ? 'Оплачено' : 'Подобрано';

  return (
    <Card sx={{ overflow: 'hidden' }}>
      <Box sx={{ p: { xs: 2.5, sm: 3 }, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
        <Box>
          <Typography variant="h3" component="h2">Товарные позиции</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
            Исходные позиции заявки и предложения поставщиков
          </Typography>
        </Box>
        <Chip
          color={scenario.processedCount > 0 ? 'primary' : 'default'}
          label={`${scenario.processedCount} из ${totalCount} подобрано`}
          sx={{ flexShrink: 0, display: { xs: 'none', sm: 'inline-flex' } }}
        />
      </Box>

      <TableContainer sx={{ display: { xs: 'none', md: 'block' } }}>
        <Table aria-label="Товарные позиции заявки" sx={{ tableLayout: 'fixed', minWidth: 860 }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ width: '41%', pl: 3 }}>Товар</TableCell>
              <TableCell sx={{ width: '10%' }}>Количество</TableCell>
              <TableCell sx={{ width: '13%' }}>Цена</TableCell>
              <TableCell sx={{ width: '14%' }}>Сумма</TableCell>
              <TableCell sx={{ width: '22%', pr: 3 }}>Отгрузка</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {scenario.items.map((item) => (
              <TableRow key={item.id} sx={{ verticalAlign: 'top', bgcolor: item.status === 'pending' ? '#fffdf5' : 'transparent' }}>
                <TableCell component="th" scope="row" sx={{ pl: 3, fontWeight: 400 }}>
                  <ProductNames item={item} matchedLabel={matchedLabel} showStatus />
                </TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
                  {item.quantity} {item.unit}
                </TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
                  {item.unitPriceKopecks === null ? '—' : formatMoney(item.unitPriceKopecks)}
                </TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
                  {item.lineTotalKopecks === null ? '—' : formatMoney(item.lineTotalKopecks)}
                </TableCell>
                <TableCell sx={{ pr: 3 }}>
                  <ShippingInfo item={item} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ display: { xs: 'block', md: 'none' } }}>
        {scenario.items.map((item) => (
          <Box
            component="article"
            key={item.id}
            sx={{ p: 2.5, borderTop: '1px solid', borderColor: 'divider', bgcolor: item.status === 'pending' ? '#fffdf5' : 'transparent' }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 1.5 }}>
              <Typography variant="caption" color="text.secondary">Позиция {item.id}</Typography>
              <ItemStatus item={item} matchedLabel={matchedLabel} />
            </Box>
            <ProductNames item={item} />
            <Box component="dl" sx={{ display: 'grid', gridTemplateColumns: '0.75fr 1fr 1fr', gap: 1.5, m: 0, mt: 2.5 }}>
              <MobileValue label="Количество" value={`${item.quantity} ${item.unit}`} />
              <MobileValue label="Цена" value={item.unitPriceKopecks === null ? '—' : formatMoney(item.unitPriceKopecks)} />
              <MobileValue label="Сумма" value={item.lineTotalKopecks === null ? '—' : formatMoney(item.lineTotalKopecks)} strong />
            </Box>
            <Box sx={{ mt: 2 }}><ShippingInfo item={item} /></Box>
          </Box>
        ))}
      </Box>

      <Box sx={{ p: { xs: 2.5, sm: 3 }, borderTop: '1px solid', borderColor: 'divider', bgcolor: 'grey.50', display: 'flex', alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between', flexDirection: { xs: 'column', sm: 'row' }, gap: 1.5 }}>
        <Box>
          <Typography variant="subtitle2">
            {scenario.totalKopecks === null ? 'Итог пока не рассчитан' : isPartial ? 'Итого по оценённым позициям' : 'Итого по заявке'}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.25 }}>
            {scenario.totalKopecks === null
              ? 'Цены появятся после подбора предложений'
              : isPartial
                ? 'Итог не включает позицию, ожидающую подбора'
                : 'Все товарные позиции включены'}
          </Typography>
        </Box>
        <Typography sx={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
          {scenario.totalKopecks === null ? '—' : formatMoney(scenario.totalKopecks)}
        </Typography>
      </Box>
    </Card>
  );
}

function ProductNames({ item, matchedLabel = 'Подобрано', showStatus = false }: { item: OrderItem; matchedLabel?: string; showStatus?: boolean }) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.4 }}>
        Вы запросили
      </Typography>
      <Typography variant="body2" sx={{ fontWeight: 600, overflowWrap: 'anywhere' }}>
        {item.clientName}
      </Typography>
      <Box sx={{ mt: 1.5, pl: 1.5, borderLeft: '2px solid', borderColor: item.status === 'matched' ? '#ffb3ba' : '#fedf89' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 0.4 }}>
          <Typography variant="caption" color="text.secondary">
            Предложение поставщика
          </Typography>
          {showStatus && <ItemStatus item={item} matchedLabel={matchedLabel} />}
        </Box>
        {item.status === 'matched' ? (
          <>
            <Typography variant="body2" sx={{ overflowWrap: 'anywhere' }}>{item.supplierName}</Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.4, fontFamily: 'monospace' }}>
              {item.supplierSku}
            </Typography>
          </>
        ) : (
          <Typography variant="body2" color="text.secondary">—</Typography>
        )}
      </Box>
    </Box>
  );
}

function ItemStatus({ item, matchedLabel = 'Подобрано' }: { item: OrderItem; matchedLabel?: string }) {
  return item.status === 'matched' ? (
    <Chip color="success" icon={<PackageCheck size={14} />} label={matchedLabel} />
  ) : (
    <Chip color="warning" icon={<Clock3 size={14} />} label="Ожидает подбора" />
  );
}

function MobileValue({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <Box sx={{ minWidth: 0 }}>
      <Typography component="dt" variant="caption" color="text.secondary">{label}</Typography>
      <Typography component="dd" variant="body2" sx={{ m: 0, mt: 0.4, fontWeight: strong ? 650 : 500, whiteSpace: 'nowrap', fontSize: 13, fontVariantNumeric: 'tabular-nums' }}>
        {value}
      </Typography>
    </Box>
  );
}

function ShippingInfo({ item }: { item: OrderItem }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 0.75, color: item.shippingEta ? 'text.secondary' : 'warning.dark' }}>
      <Truck size={16} style={{ flexShrink: 0, marginTop: 2 }} />
      <Typography variant="caption" sx={{ color: 'inherit' }}>
        {item.shippingEta ?? 'Срок будет известен после подбора'}
      </Typography>
    </Box>
  );
}
