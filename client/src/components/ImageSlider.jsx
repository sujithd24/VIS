import { Box, AspectRatio, IconButton } from '@mui/joy';
import ArrowBack from '@mui/icons-material/ArrowBack';
import ArrowForward from '@mui/icons-material/ArrowForward';
import { useState, useEffect } from 'react';

export default function ImageSlider({ images = [] }) {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  // 🔄 Auto-play effect
  useEffect(() => {
    const timer = setInterval(next, 3000); // change slide every 3 seconds
    return () => clearInterval(timer);     // cleanup on unmount
  }, []);

  return (
    <Box sx={{ position: 'relative', width: '100%', height:200}}>
      <AspectRatio ratio="6/1">
        <img
          src={images[index]}
          alt={`slide-${index}`}
          style={{ objectFit: 'cover' }}
        />
      </AspectRatio>

      {/* Navigation buttons */}
      <IconButton
        variant="soft"
        color="neutral"
        onClick={prev}
        sx={{ position: 'absolute', top: '50%', left: 8 }}
      >
        <ArrowBack />
      </IconButton>
      <IconButton
        variant="soft"
        color="neutral"
        onClick={next}
        sx={{ position: 'absolute', top: '50%', right: 8 }}
      >
        <ArrowForward />
      </IconButton>
    </Box>
  );
}