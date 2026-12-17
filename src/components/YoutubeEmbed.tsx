import { Box } from '@mui/material';
import { getYoutubeEmbedUrl } from '../utils/youtube';

interface YoutubeEmbedProps {
  url: string;
  title: string;
}

export default function YoutubeEmbed({ url, title }: YoutubeEmbedProps) {
  const embedUrl = getYoutubeEmbedUrl(url);

  if (!embedUrl) {
    return null;
  }

  return (
    <Box
      component="iframe"
      src={embedUrl}
      title={title}
      loading="lazy"
      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      sx={{ width: '100%', aspectRatio: '16 / 9', border: 0, borderRadius: 2, display: 'block', bgcolor: 'divider' }}
    />
  );
}
