import { useMemo, useState } from 'react';
import {
  AppBar, Box, Chip, Container, FormControl, InputLabel, MenuItem,
  Select, Toolbar, Typography,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import Logo from './components/Logo';
import OrderItems from './components/OrderItems';
import OrderStatus from './components/OrderStatus';
import OrderSummary from './components/OrderSummary';
import PayerCard from './components/PayerCard';
import { getScenario, order, scenarioOptions } from './data/scenarios';
import type { ScenarioId } from './types';

export default function App() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>('matching');
  const scenario = useMemo(() => getScenario(scenarioId), [scenarioId]);

  const handleScenarioChange = (event: SelectChangeEvent<ScenarioId>) => {
    setScenarioId(event.target.value as ScenarioId);
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'rgba(255,255,255,0.94)', color: 'text.primary', borderBottom: '1px solid', borderColor: 'divider', backdropFilter: 'blur(12px)' }}>
        <Toolbar sx={{ px: '0 !important' }}>
          <Container maxWidth="xl" sx={{ maxWidth: '1200px !important', display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 74, px: { xs: 2, sm: 3 } }}>
            <Logo />
            <Chip label="Учебный кабинет" variant="outlined" sx={{ display: { xs: 'none', sm: 'inline-flex' }, bgcolor: 'grey.50' }} />
          </Container>
        </Toolbar>
      </AppBar>

      <Container component="main" maxWidth="xl" sx={{ maxWidth: '1200px !important', flexGrow: 1, px: { xs: 2, sm: 3 }, py: { xs: 3, sm: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: { sm: 'center' }, justifyContent: 'space-between', flexDirection: { xs: 'column', sm: 'row' }, gap: 2.5, mb: 3 }}>
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Мои заявки
            </Typography>
            <Typography variant="h1" component="h1" sx={{ mt: 0.5 }}>
              Заявка №{order.number}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
              Товары, стоимость и документы по вашей заявке
            </Typography>
          </Box>
          <FormControl size="small" sx={{ width: { xs: '100%', sm: 260 }, flexShrink: 0 }}>
            <InputLabel id="scenario-label">Сценарий демо</InputLabel>
            <Select<ScenarioId>
              labelId="scenario-label"
              id="scenario"
              value={scenarioId}
              label="Сценарий демо"
              onChange={handleScenarioChange}
            >
              {scenarioOptions.map((option) => (
                <MenuItem key={option.id} value={option.id}>{option.label}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1.65fr) minmax(300px, 0.85fr)' }, gap: 3, alignItems: 'start' }}>
          <OrderStatus scenario={scenario} />
          <OrderSummary order={order} scenario={scenario} />
        </Box>

        <Box sx={{ mt: 3 }}>
          <OrderItems scenario={scenario} totalCount={order.totalCount} />
        </Box>

        <Box sx={{ mt: 3 }}>
          <PayerCard payer={order.payer} />
        </Box>
      </Container>

      <Box component="footer" sx={{ borderTop: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
        <Container maxWidth="xl" sx={{ maxWidth: '1200px !important', px: { xs: 2, sm: 3 }, py: 2.5, display: 'flex', justifyContent: 'space-between', flexDirection: { xs: 'column', sm: 'row' }, gap: 0.5 }}>
          <Typography variant="caption" color="text.secondary">Плазма · Кабинет покупателя</Typography>
          <Typography variant="caption" color="text.secondary">Учебный прототип · Данные вымышленные</Typography>
        </Container>
      </Box>
    </Box>
  );
}
