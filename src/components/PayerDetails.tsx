import { Accordion, AccordionDetails, AccordionSummary, Box, Link, Typography } from '@mui/material';
import { Building2, ChevronDown } from 'lucide-react';
import type { Order } from '../types';

export default function PayerDetails({ payer }: { payer: Order['payer'] }) {
  return (
    <Accordion disableGutters elevation={0} sx={{ '&::before': { display: 'none' } }}>
      <AccordionSummary
        expandIcon={<ChevronDown size={19} />}
        aria-controls="payer-details-content"
        id="payer-details-header"
        sx={{ minHeight: 40, px: 0, '& .MuiAccordionSummary-content': { my: 0.5 }, '& .MuiAccordionSummary-expandIconWrapper': { color: 'text.secondary' } }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Building2 size={20} color="#667085" />
          <Typography variant="subtitle1">Плательщик</Typography>
        </Box>
      </AccordionSummary>
      <AccordionDetails sx={{ px: 0, pt: 1, pb: 0 }}>
        <Box component="dl" sx={{ m: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <Field label="Организация" value={payer.name} full />
          <Field label="ИНН" value={payer.inn} mono />
          <Field label="КПП" value={payer.kpp} mono />
          <Field label="Адрес" value={payer.address} full />
          <Box sx={{ gridColumn: '1 / -1' }}>
            <Typography variant="caption" color="text.secondary">Email</Typography>
            <Box>
              <Link href={`mailto:${payer.email}`} variant="body2">{payer.email}</Link>
            </Box>
          </Box>
        </Box>
      </AccordionDetails>
    </Accordion>
  );
}

function Field({ label, value, mono = false, full = false }: { label: string; value: string; mono?: boolean; full?: boolean }) {
  return (
    <Box sx={{ gridColumn: full ? '1 / -1' : 'auto' }}>
      <Typography variant="caption" color="text.secondary">{label}</Typography>
      <Typography variant="body2" sx={{ mt: 0.25, fontWeight: 500, overflowWrap: 'anywhere', fontFamily: mono ? 'monospace' : 'inherit' }}>
        {value}
      </Typography>
    </Box>
  );
}
