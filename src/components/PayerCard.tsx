import { Box, Card, CardContent, Link, Typography } from '@mui/material';
import { Building2 } from 'lucide-react';
import type { Order } from '../types';

export default function PayerCard({ payer }: { payer: Order['payer'] }) {
  return (
    <Card>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2.5 }}>
          <Building2 size={20} color="#667085" />
          <Typography variant="subtitle1">Плательщик</Typography>
        </Box>
        <Box component="dl" sx={{ m: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: '1.4fr 1fr 1.4fr 1fr' }, gap: { xs: 2, lg: 3 } }}>
          <Field label="Организация" value={payer.name} />
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
            <Field label="ИНН" value={payer.inn} mono />
            <Field label="КПП" value={payer.kpp} mono />
          </Box>
          <Field label="Адрес" value={payer.address} />
          <Box>
            <Typography variant="caption" color="text.secondary">Email</Typography>
            <Box>
              <Link href={`mailto:${payer.email}`} variant="body2">{payer.email}</Link>
            </Box>
          </Box>
        </Box>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2.5, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
          {payer.note}
        </Typography>
      </CardContent>
    </Card>
  );
}

function Field({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary">{label}</Typography>
      <Typography variant="body2" sx={{ mt: 0.25, fontWeight: 500, overflowWrap: 'anywhere', fontFamily: mono ? 'monospace' : 'inherit' }}>
        {value}
      </Typography>
    </Box>
  );
}
