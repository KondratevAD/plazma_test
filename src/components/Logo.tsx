import { Box, Typography } from '@mui/material';

export function LogoMark({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="#98881A" />
      <path d="M11 10.5H22.2C27.1 10.5 30 13.2 30 17.6C30 22 27.1 24.7 22.2 24.7H17V30H11V10.5Z" fill="white" />
      <path d="M17 15.6V19.6H21.6C23.1 19.6 23.9 18.9 23.9 17.6C23.9 16.3 23.1 15.6 21.6 15.6H17Z" fill="#98881A" />
      <path d="M28.7 25.2L31.5 28" stroke="#FDE68A" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
      <LogoMark />
      <Box>
        <Typography sx={{ fontSize: 19, lineHeight: 1.1, fontWeight: 700, letterSpacing: '-0.025em' }}>
          Плазма
        </Typography>
        <Typography sx={{ mt: 0.35, color: 'text.secondary', fontSize: 10, lineHeight: 1, fontWeight: 600, letterSpacing: '0.075em', textTransform: 'uppercase' }}>
          Кабинет покупателя
        </Typography>
      </Box>
    </Box>
  );
}
