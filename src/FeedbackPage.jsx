import { useState } from 'react';
import { Box, Button, Divider, IconButton, Paper, Rating, Stack, TextField, Typography } from '@mui/material';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import EditOutlined from '@mui/icons-material/EditOutlined';
import DeleteOutline from '@mui/icons-material/DeleteOutlineRounded';
import ForumOutlined from '@mui/icons-material/ForumOutlined';

const panel = { p: { xs: 2.5, md: 4 }, borderRadius: 4, borderColor: '#dcded5' };
const heading = { fontWeight: 700, letterSpacing: '-.04em', fontSize: 25 };

const initialFeedback = {
  id: Date.now().toString(),
  text: '',
  rating: 0,
  editing: false,
};

export default function FeedbackPage() {
  const [feedback, setFeedback] = useState(initialFeedback);
  const [feedbackList, setFeedbackList] = useState([]);

  const AddToList = () => {
    if (feedback.text.trim() !== '') {
      if (feedback.editing) {
        const updatedList = feedbackList.filter((item) => item.id !== feedback.id);
        setFeedbackList([...updatedList, { ...feedback, editing: false }]);
      } else {
        setFeedbackList([...feedbackList, { ...feedback, id: Date.now().toString() }]);
      }
      setFeedback(initialFeedback);
    }
  };

  const deleteItem = (id) => {
    const updatedList = feedbackList.filter((item) => item.id !== id);
    setFeedbackList(updatedList);
  };

  const editItem = (id) => {
    const itemtoEdit = feedbackList.find((item) => item.id === id);
    if (itemtoEdit) {
      setFeedback({ ...itemtoEdit, editing: true });
    }
  };

  const avgRating = feedbackList.length > 0 ? (feedbackList.reduce((acc, item) => acc + item.rating, 0) / feedbackList.length).toFixed(2) : 0;
  return (
    <Stack spacing={2.5}>
      <Box sx={{ position: 'relative', isolation: 'isolate', overflow: 'hidden', bgcolor: '#233d34', color: '#fff', borderRadius: 4, p: { xs: 3, md: 5 }, '&::after': { content: '""', position: 'absolute', zIndex: -1, inset: '0 0 0 50%', background: 'repeating-radial-gradient(ellipse at 95% 110%, transparent 0 16px, #a6c28d55 17px 18px, transparent 19px 30px)', maskImage: 'linear-gradient(90deg, transparent, black)' } }}>
        <Typography component="h2" sx={{ fontFamily: 'Georgia, serif', fontSize: { xs: 39, md: 62 }, letterSpacing: '-.055em', lineHeight: 1.1 }}>Feedback &amp; ratings</Typography>
        <Stack direction="row" alignItems="center" flexWrap="wrap" gap={1.5} mt={3}>
          <Rating readOnly precision={0.5} value={Number(avgRating)} sx={{ color: '#d1ec83', '& .MuiRating-iconEmpty': { color: '#afc1b6' } }} />
          <Typography>Average rating: {avgRating}</Typography>
        </Stack>
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0, .9fr) minmax(0, 1.1fr)' }, gap: 2.5, alignItems: 'start' }}>
        <Paper variant="outlined" sx={panel}>
          <Stack spacing={2.5}>
            <Typography component="h3" sx={heading}>{feedback.editing ? 'Edit feedback' : 'Leave feedback'}</Typography>
            <TextField label="Feedback" placeholder="How was your experience?" multiline rows={4} fullWidth
              value={feedback.text} onChange={e => setFeedback({ ...feedback, text: e.target.value })} />
            <TextField label="Star Rating" type="number" value={feedback.rating}
              onChange={e => {
                if (parseInt(e.target.value) > 5 || parseInt(e.target.value) < 1) {
                  alert("Please enter a rating between 1 and 5");
                } else {
                  setFeedback({ ...feedback, rating: parseInt(e.target.value) || 0 });
                }
              }}
            />
            <Stack direction="row" gap={1}>
              <Button onClick={AddToList} variant="contained" disableElevation endIcon={<ArrowForwardRounded />} sx={{ bgcolor: '#284c3f', borderRadius: 8, px: 2.5, py: 1, textTransform: 'none' }}>{feedback.editing ? 'Save changes' : 'Add feedback'}</Button>
            </Stack>
          </Stack>
        </Paper>
        <Paper component="section" variant="outlined" sx={panel}>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Typography component="h3" sx={heading}>Recent feedback</Typography>
            <Box sx={{ bgcolor: '#edf3df', px: 1.4, borderRadius: 8, fontWeight: 700 }}>{feedbackList.length}</Box>
          </Stack>
          <Divider sx={{ my: 2.5 }} />
          {!feedbackList.length && <Stack alignItems="center" spacing={1.5} sx={{ py: 4, bgcolor: '#f5f7ef', borderRadius: 3 }}>
            <ForumOutlined sx={{ color: '#50684b', fontSize: 32 }} /><Typography color="text.secondary">Your first review will appear here.</Typography>
          </Stack>}
          <Stack spacing={2} divider={<Divider />}>{feedbackList.map(entry => (
            <Box key={entry.id}>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Rating readOnly size="small" value={entry.rating} />
                <Box><IconButton aria-label="Edit feedback" onClick={() => editItem(entry.id)}><EditOutlined fontSize="small" /></IconButton>
                  <IconButton aria-label="Delete feedback" onClick={() => deleteItem(entry.id)}><DeleteOutline fontSize="small" /></IconButton></Box>
              </Stack>
              <Typography sx={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{entry.text}</Typography>
            </Box>
          ))}</Stack>
        </Paper>
      </Box>
    </Stack>
  );
}
