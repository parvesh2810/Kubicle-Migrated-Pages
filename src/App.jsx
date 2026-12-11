import { useState } from 'react';
import { Box, Card, CardContent, Container, Tab, Tabs, Typography } from '@mui/material';
import Playground from './Playground.jsx';
import ReverseStringwithCustomHook from './ReverseStringwithCustomHook.jsx';
import FeedbackPage from './FeedbackPage.jsx';

const images = [
  { file: 'Data Exports Page.png', alt: 'Data Exports Page' },
  { file: 'Edit Learning Group Page.png', alt: 'Edit Learning Group Page' },
  { file: 'Impact Dashboard Page 1 .png', alt: 'Impact Dashboard Page 1' },
  { file: 'Impact Dashboard Page 2.png', alt: 'Impact Dashboard Page 2' },
  { file: 'Impact Dashboard Page 3.png', alt: 'Impact Dashboard Page 3' },
  { file: 'LG List Page.png', alt: 'LG List Page' },
  { file: 'Learner Management Table.png', alt: 'Learner Management Table' },
  { file: 'Licsence Dashboard.png', alt: 'Licsence Dashboard' },
  { file: 'Multi Org Setup.png', alt: 'Multi Org Setup' },
  { file: 'My Achievements Page.png', alt: 'My Achievements Page' },
  { file: 'Projects Page.png', alt: 'Projects Page' },
  { file: 'Semester Template Library.png', alt: 'Semester Template Library' },
];

const videos = [
  { file: 'Learner Management Table Full Video.mp4', title: 'Learner Management Table Full Video' },
  { file: 'Lessons Page.mp4', title: 'Lessons Page' },
  { file: 'My Learning Page Part 1 .mp4', title: 'My Learning Page Part 1' },
  { file: 'My Learning Page copy.mp4', title: 'My Learning Page copy' },
  { file: 'Public Library.mp4', title: 'Public Library' },
  { file: 'Semester Page, Leaderboard and Semester Creation.mp4', title: 'Semester Page, Leaderboard and Semester Creation' },
];

const mediaUrl = (file) => `/media/${encodeURI(file)}`;

const galleryGridSx = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 600px), 1fr))',
  gap: 2.5,
  mb: 5,
};

const cardSx = {
  overflow: 'hidden',
  borderRadius: 2,
  boxShadow: 2,
};

function MediaGallery() {
  return (
    <>
      <Box component="section" aria-labelledby="images-heading">
        <Typography id="images-heading" component="h2" variant="h5" sx={{ mb: 2 }}>
          Images
        </Typography>
        <Box sx={galleryGridSx}>
          {images.map(({ file, alt }) => (
            <Card key={file} sx={cardSx}>
              <Box
                component="img"
                src={mediaUrl(file)}
                alt={alt}
                loading="lazy"
                sx={{ display: 'block', width: '100%', height: 'auto' }}
              />
            </Card>
          ))}
        </Box>
      </Box>

      <Box component="section" aria-labelledby="videos-heading">
        <Typography id="videos-heading" component="h2" variant="h5" sx={{ mb: 2 }}>
          Videos
        </Typography>
        <Box sx={galleryGridSx}>
          {videos.map(({ file, title }) => (
            <Card key={file} sx={cardSx}>
              <Box
                component="video"
                controls
                preload="metadata"
                sx={{ display: 'block', width: '100%', aspectRatio: '16 / 9', bgcolor: 'black' }}
              >
                <source src={mediaUrl(file)} type="video/mp4" />
                Your browser does not support the video tag.
              </Box>
              <CardContent>
                <Typography component="p" variant="body2" color="text.secondary">
                  {title}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <Container component="main" maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <Typography component="h1" variant="h4" sx={{ mb: 2 }}>
        Parvesh Jain Work Samples
      </Typography>
      <Typography component="p" variant="body1" sx={{ mb: 4 }}>
        This is a collection of work samples demonstrating work in Kubicle.
      </Typography>
      <Tabs
        value={activeTab}
        onChange={(_, value) => setActiveTab(value)}
        variant="scrollable"
        aria-label="Main pages"
        sx={{ mb: 4, borderBottom: 1, borderColor: 'divider' }}
      >
        <Tab id="main-tab-gallery" aria-controls="main-panel-gallery" label="Kubicle Migrated Pages" />
        {/* <Tab id="main-tab-playground" aria-controls="main-panel-playground" label="Playground" /> */}
        {/* <Tab id="main-tab-reverse-string" aria-controls="main-panel-reverse-string" label="Reverse String" /> */}
        {/* <Tab id="main-tab-feedback" aria-controls="main-panel-feedback" label="Feedback & Ratings" /> */}
      </Tabs>
      <Box
        role="tabpanel"
        id="main-panel-gallery"
        aria-labelledby="main-tab-gallery"
        hidden={activeTab !== 0}
      >
        {activeTab === 0 && <MediaGallery />}
      </Box>
      <Box
        role="tabpanel"
        id="main-panel-playground"
        aria-labelledby="main-tab-playground"
        hidden={activeTab !== 1}
      >
        {activeTab === 1 && <Playground />}
      </Box>
      <Box
        role="tabpanel"
        id="main-panel-reverse-string"
        aria-labelledby="main-tab-reverse-string"
        hidden={activeTab !== 2}
      >
        {activeTab === 2 && <ReverseStringwithCustomHook />}
      </Box>
      <Box
        role="tabpanel"
        id="main-panel-feedback"
        aria-labelledby="main-tab-feedback"
        hidden={activeTab !== 3}
      >
        {activeTab === 3 && <FeedbackPage />}
      </Box>
    </Container>
  );
}

export default App;
