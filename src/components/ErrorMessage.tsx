import { Alert, AlertTitle, Button } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';

interface ErrorMessageProps {
  message?: string;
  onRetry?: () => void;
}

export default function ErrorMessage({
  message = 'The data could not be loaded. Check your internet connection and try again.',
  onRetry,
}: ErrorMessageProps) {
  return (
    <Alert
      severity="error"
      variant="outlined"
      sx={{ my: 4, alignItems: 'center', bgcolor: 'background.paper', borderRadius: 2 }}
      action={
        onRetry && (
          <Button color="error" variant="outlined" startIcon={<RefreshIcon />} onClick={onRetry}>
            Try again
          </Button>
        )
      }
    >
      <AlertTitle>Something went wrong</AlertTitle>
      {message}
    </Alert>
  );
}
