import {
  Box, Card, CardContent, Chip, Divider, Step, StepLabel, Stepper,
  Typography, useMediaQuery,
} from '@mui/material';
import { Check, Info, PackageSearch } from 'lucide-react';
import type { OrderScenario } from '../types';

const steps = [
  'Заявка получена',
  'Подбор товаров',
  'Предложение готово',
  'Заказ подтверждён',
  'Отгрузка',
];

export default function OrderStatus({ scenario }: { scenario: OrderScenario }) {
  const isMobile = useMediaQuery('(max-width:699.95px)');

  return (
    <Card>
      <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
        <Box aria-live="polite">
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 2.5 }}>
            <Box sx={{ width: 44, height: 44, borderRadius: 2.5, display: 'grid', placeItems: 'center', bgcolor: 'primary.light', color: 'primary.dark' }}>
              <PackageSearch size={23} strokeWidth={1.8} />
            </Box>
            <Chip color="primary" label={scenario.statusLabel} />
          </Box>
          <Typography variant="h2" component="h2">{scenario.title}</Typography>
          <Typography color="text.secondary" sx={{ mt: 1, maxWidth: 620 }}>
            {scenario.description}
          </Typography>
          {scenario.nextAction && (
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mt: 2.25, p: 1.5, borderRadius: 2, bgcolor: 'grey.50' }}>
              <Box component="span" sx={{ color: 'primary.dark', lineHeight: 0, mt: '2px', flexShrink: 0 }}>
                <Info size={17} />
              </Box>
              <Typography variant="body2" color="text.secondary">{scenario.nextAction}</Typography>
            </Box>
          )}
        </Box>

        <Divider sx={{ my: 3 }} />

        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Этапы обработки
        </Typography>
        <Stepper
          activeStep={scenario.activeStep}
          orientation={isMobile ? 'vertical' : 'horizontal'}
          alternativeLabel={!isMobile}
          className="order-stepper"
        >
          {steps.map((label, index) => (
            <Step key={label} completed={index < scenario.activeStep}>
              <StepLabel
                slots={{ stepIcon: index < scenario.activeStep ? CompletedStepIcon : undefined }}
                optional={index === scenario.activeStep ? <Typography variant="caption" color="primary.dark">Сейчас</Typography> : undefined}
              >
                {label}
              </StepLabel>
            </Step>
          ))}
        </Stepper>
      </CardContent>
    </Card>
  );
}

function CompletedStepIcon() {
  return (
    <Box sx={{ width: 24, height: 24, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'primary.main', color: 'white' }}>
      <Check size={15} strokeWidth={2.5} />
    </Box>
  );
}

