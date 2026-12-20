import { Box, useTheme } from '@mui/material';

const EXTERNO = 2 * Math.PI * 37;
const INTERNO = 2 * Math.PI * 29;

export const DiscoLoading = () => {
  const { palette } = useTheme();
  const sulco = {
    fill: 'none',
    stroke: palette.primary.main,
    strokeWidth: 3,
    strokeLinecap: 'round',
  } as const;

  return (
    <Box
      component="svg"
      viewBox="0 0 100 100"
      aria-hidden="true"
      sx={{
        width: 96,
        height: 96,
        '@keyframes horario': { to: { transform: 'rotate(360deg)' } },
        '@keyframes antiHorario': { to: { transform: 'rotate(-360deg)' } },
        '& .sulco': { transformOrigin: '50px 50px' },
        '& .externo': { animation: 'horario 1.2s linear infinite' },
        '& .interno': { animation: 'antiHorario 1.2s linear infinite' },
        // Com "reduzir movimento", gira devagar em vez de parar: ainda mostra que está carregando.
        '@media (prefers-reduced-motion: reduce)': {
          '& .sulco': { animationDuration: '6s' },
        },
      }}
    >
      <circle cx="50" cy="50" r="46" fill={palette.background.paper} />
      <circle
        className="sulco externo"
        cx="50"
        cy="50"
        r="37"
        strokeDasharray={`${EXTERNO * 0.7} ${EXTERNO * 0.3}`}
        {...sulco}
      />
      <circle
        className="sulco interno"
        cx="50"
        cy="50"
        r="29"
        strokeDasharray={`${INTERNO * 0.7} ${INTERNO * 0.3}`}
        {...sulco}
      />
      <circle cx="50" cy="50" r="19" fill={palette.primary.main} />
      <circle cx="50" cy="50" r="4" fill={palette.background.default} />
    </Box>
  );
};
