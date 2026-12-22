import { useMemo, useState } from 'react';
import {
  AppBar, Box, Button, Container, FormControl, MenuItem,
  Select, Toolbar, Typography,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import { MessageCircle } from 'lucide-react';
import Logo from './components/Logo';
import OrderItems from './components/OrderItems';
import OrderStatus from './components/OrderStatus';
import OrderSummary from './components/OrderSummary';
import { getScenario, order, scenarioOptions } from './data/scenarios';
import type { ScenarioId } from './types';

export default function App() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>('received');
  const scenario = useMemo(() => getScenario(scenarioId), [scenarioId]);

  const handleScenarioChange = (event: SelectChangeEvent<ScenarioId>) => {
    setScenarioId(event.target.value as ScenarioId);
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Box component="aside" aria-label="Технические настройки демонстрации" sx={{ bgcolor: 'grey.900', color: 'white' }}>
        <Container maxWidth="xl" sx={{ maxWidth: '1200px !important', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: { xs: 1, sm: 2 }, px: { xs: 2, sm: 3 }, py: 1 }}>
          <Typography variant="caption" sx={{ color: 'grey.300', fontWeight: 650, letterSpacing: '0.07em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
            Демо-режим
          </Typography>
          <FormControl size="small" sx={{ width: { xs: 220, sm: 260 }, flexShrink: 0 }}>
            <Select<ScenarioId>
              id="scenario"
              value={scenarioId}
              onChange={handleScenarioChange}
              inputProps={{ 'aria-label': 'Сценарий демо' }}
              sx={{ bgcolor: 'background.paper', borderRadius: 2 }}
            >
              {scenarioOptions.map((option) => (
                <MenuItem key={option.id} value={option.id}>{option.label}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Container>
      </Box>

      <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'rgba(255,255,255,0.96)', color: 'text.primary', borderBottom: '1px solid', borderColor: 'divider', backdropFilter: 'blur(12px)', top: 0 }}>
        <Toolbar sx={{ px: '0 !important' }}>
          <Container maxWidth="xl" sx={{ maxWidth: '1200px !important', display: 'flex', alignItems: 'center', minHeight: { xs: 68, sm: 82 }, px: { xs: 2, sm: 3 }, py: 1 }}>
            <Logo />
          </Container>
        </Toolbar>
      </AppBar>

      <Container component="main" maxWidth="xl" sx={{ maxWidth: '1200px !important', flexGrow: 1, px: { xs: 2, sm: 3 }, py: { xs: 3, sm: 4 } }}>
        <Box sx={{ mb: 3, display: 'flex', alignItems: { sm: 'center' }, justifyContent: 'space-between', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Мои заявки
            </Typography>
            <Typography variant="h1" component="h1" sx={{ mt: 0.5 }}>
              Заявка №{order.number}
            </Typography>
          </Box>
          <Button
            component="a"
            href="https://plazma-online.ru/contacts/"
            target="_blank"
            rel="noreferrer"
            variant="outlined"
            startIcon={<MessageCircle size={18} />}
            sx={{ alignSelf: { xs: 'stretch', sm: 'auto' } }}
          >
            Связаться с менеджером
          </Button>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1.65fr) minmax(300px, 0.85fr)' }, gap: 3, alignItems: 'stretch' }}>
          <OrderStatus scenario={scenario} />
          <OrderSummary order={order} scenario={scenario} />
        </Box>

        <Box sx={{ mt: 3 }}>
          <OrderItems scenario={scenario} totalCount={order.totalCount} />
        </Box>

      </Container>

      <Box component="footer" sx={{ borderTop: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
        <Container maxWidth="xl" sx={{ maxWidth: '1200px !important', px: { xs: 2, sm: 3 }, py: 2.5, display: 'flex', justifyContent: 'space-between', flexDirection: { xs: 'column', sm: 'row' }, gap: 0.5 }}>
          <Typography variant="caption" color="text.secondary">Плазма Онлайн · Кабинет покупателя</Typography>
          <Typography variant="caption" color="text.secondary">Учебный прототип · Данные вымышленные</Typography>
        </Container>
      </Box>
    </Box>
  );
}
