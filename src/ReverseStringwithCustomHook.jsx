import { useState, useEffect } from 'react';
import { Box, Button, Paper, TextField, Typography } from '@mui/material';
import useReverseString from './useReverseString.js';

const ReverseStringwithCustomHook = () => {
  const [search, setSearch] = useState('');

  const handleChange = (event) => {
    setSearch(event.target.value);
  };

  const reverseString = useReverseString(search);

  return (
    <Box component="section" aria-labelledby="playground-heading">
      <Typography id="playground-heading" component="h2" variant="h5" sx={{ mb: 2 }}>
        Reverse String with Custom Hook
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
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <TextField
            label="input string"
            variant="outlined"
            value={search}
            onChange={handleChange}
          />
          <Typography id="playground-heading" component="h2" variant="h5" sx={{ mb: 2 }}>
            Reversed Value: {reverseString}
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}

export default ReverseStringwithCustomHook;
