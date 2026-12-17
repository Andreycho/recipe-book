import { Box, Stack, Typography } from '@mui/material';

interface InstructionStepsProps {
  steps: string[];
}

export default function InstructionSteps({ steps }: InstructionStepsProps) {
  return (
    <Stack component="ol" spacing={2.5} sx={{ listStyle: 'none', p: 0, m: 0 }}>
      {steps.map((step, index) => (
        <Box component="li" key={index} sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
          <Box
            aria-hidden="true"
            sx={{
              flexShrink: 0,
              width: 32,
              height: 32,
              borderRadius: '50%',
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              display: 'grid',
              placeItems: 'center',
              fontWeight: 700,
              fontSize: '0.875rem',
            }}
          >
            {index + 1}
          </Box>
          <Typography sx={{ pt: 0.25 }}>{step}</Typography>
        </Box>
      ))}
    </Stack>
  );
}
