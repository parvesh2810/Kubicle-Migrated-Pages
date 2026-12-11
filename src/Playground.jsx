import { useState, useEffect } from 'react';
import { Box, Paper, TextField, Typography } from '@mui/material';

const Playground = () => {
  const [search, setSearch] = useState('');
  const [useDebouncing, setUseDebouncing] = useState('');

  const handleChange = (event) => {
    setSearch(event.target.value);
  };

  useEffect(() => {
    if (search.trim() === '') {
      setUseDebouncing('');
      return;
    }
    const timer = setTimeout(() => setUseDebouncing(search), 1000);
    return () => clearTimeout(timer);
  }, [search]);

  return (
    <Box component="section" aria-labelledby="playground-heading">
      <Typography id="playground-heading" component="h2" variant="h5" sx={{ mb: 2 }}>
        Debouncing Example
      </Typography>
      <Paper
        variant="outlined"
        sx={{
          minHeight: 280,
          p: 3,
          borderStyle: 'dashed',
          display: 'grid',
          placeItems: 'center',
          textAlign: 'center',
        }}
      >
        <Box>
          <TextField
            label="Search Bar"
            variant="outlined"
            value={search}
            onChange={handleChange}
          />
          {useDebouncing.trim() !== '' && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="body1">You typed: {useDebouncing}</Typography>
            </Box>
          )}
        </Box>
      </Paper>
    </Box>
  );
}

export default Playground;
