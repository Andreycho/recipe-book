import { Box, CircularProgress, Typography } from '@mui/material';

interface LoadingProps {
  text?: string;
}

export default function Loading({ text = 'Loading...' }: LoadingProps) {
  return (
    <Box
      role="status"
      aria-live="polite"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
        py: 8,
      }}
    >
      <CircularProgress color="primary" aria-hidden="true" />
      <Typography color="text.secondary">{text}</Typography>
    </Box>
  );
}
