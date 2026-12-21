import { Box, Typography } from '@mui/material';

export default function Logo() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: { xs: 'center', sm: 'flex-start' }, gap: 2 }}>
      <Box
        component="img"
        src="/logo-plazma.png"
        alt="Плазма Онлайн"
        sx={{ display: 'block', width: { xs: 180, sm: 194 }, height: 'auto', flexShrink: 0 }}
      />
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ display: { xs: 'none', md: 'block' }, pl: 2, borderLeft: '1px solid', borderColor: 'divider', whiteSpace: 'nowrap', fontWeight: 500 }}
      >
        Кабинет покупателя
      </Typography>
    </Box>
  );
}
