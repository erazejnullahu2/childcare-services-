import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  CssBaseline,
  Grid,
  Stack,
  Toolbar,
  Typography,
  ThemeProvider,
  createTheme,
} from '@mui/material';
import './styles.css';

const programs = [
  {
    title: 'Shqisa dhe zbulim',
    age: '1–2 vjeç',
    group: 'toddler',
    icon: '🫧',
    description: 'Prekje, tinguj dhe ngjyra për eksplorim të sigurt.',
  },
  {
    title: 'Fjalët e para',
    age: '1–3 vjeç',
    group: 'toddler',
    icon: '📚',
    description: 'Këngë dhe tregime të shkurtra për zhvillimin e gjuhës.',
  },
  {
    title: 'Atelie krijuese',
    age: '3–6 vjeç',
    group: 'preschool',
    icon: '🎨',
    description: 'Art dhe projekte të vogla për duar plot imagjinatë.',
  },
  {
    title: 'Eksploruesit e vegjël',
    age: '3–6 vjeç',
    group: 'preschool',
    icon: '🌿',
    description: 'Pyetje, natyrë dhe lojëra të thjeshta shkencore.',
  },
];

const theme = createTheme({
  palette: {
    primary: { main: '#527b61' },
    background: { default: '#fffaf4' },
  },
  typography: {
    fontFamily: 'DM Sans, Arial, sans-serif',
  },
  shape: {
    borderRadius: 10,
  },
});

function ProgramCard({ program }) {
  return (
    <Card
      elevation={0}
      className="program-card"
      sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}
    >
      <CardContent sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <Avatar className="program-icon">{program.icon}</Avatar>
        <Chip
          size="small"
          label={program.age}
          color="success"
          variant="outlined"
          sx={{ alignSelf: 'flex-start' }}
        />
        <Typography variant="h6" sx={{ mt: 2, fontFamily: 'Georgia, serif' }}>
          {program.title}
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1, mb: 2 }}>
          {program.description}
        </Typography>
        <Button
          size="small"
          sx={{ mt: 'auto', alignSelf: 'flex-start', pl: 0 }}
          href="../contact.html#booking"
        >
          Mëso më shumë →
        </Button>
      </CardContent>
    </Card>
  );
}

function App() {
  const [filter, setFilter] = useState('all');
  const [name, setName] = useState('');

  const visiblePrograms = useMemo(
    () => (filter === 'all' ? programs : programs.filter((item) => item.group === filter)),
    [filter]
  );

  const countByAge = programs.reduce(
    (count, item) => ({ ...count, [item.group]: (count[item.group] || 0) + 1 }),
    {}
  );

  return (
    <>
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, color: '#26352e', fontWeight: 700 }}>
            ✿ little nest{' '}
            <Typography component="span" color="text.secondary">
              / React UI demo
            </Typography>
          </Typography>
          <Button href="../index.html">Faqja klasike ↗</Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg">
        <Box className="react-hero">
          <Chip label="DEMONSTRIM I VEÇANTË · REACT + MUI" color="success" variant="outlined" />
          <Typography variant="h2" sx={{ mt: 2, fontFamily: 'Georgia, serif', fontWeight: 600 }}>
            Rritemi me <span>kuriozitet.</span>
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 650, mt: 2 }}>
            Ky aplikacion i vogël përdor komponentë React, props, state dhe Material UI për kartat,
            butonat, navigimin dhe filtrat.
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
            <Button variant={filter === 'all' ? 'contained' : 'outlined'} onClick={() => setFilter('all')}>
              Të gjitha
            </Button>
            <Button
              variant={filter === 'toddler' ? 'contained' : 'outlined'}
              onClick={() => setFilter('toddler')}
            >
              1–2 vjeç
            </Button>
            <Button
              variant={filter === 'preschool' ? 'contained' : 'outlined'}
              onClick={() => setFilter('preschool')}
            >
              3–6 vjeç
            </Button>
          </Stack>
        </Box>

        <Grid container spacing={2}>
          {visiblePrograms.map((program) => (
            <Grid item xs={12} sm={6} md={3} key={program.title}>
              <ProgramCard program={program} />
            </Grid>
          ))}
        </Grid>

        <Card className="welcome-card" elevation={0}>
          <CardContent>
            <Typography variant="h5" sx={{ fontFamily: 'Georgia, serif' }}>
              Një mirëseardhje e personalizuar
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Shkruaj emrin për ta parë si React state e përditëson ndërfaqen.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 2 }}>
              <input
                className="name-input"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Emri yt"
                aria-label="Emri yt"
              />
              <Typography role="status" sx={{ alignSelf: 'center' }}>
                {name ? `Mirë se erdhe, ${name}! 🌱` : 'Mirë se erdhe në Little Nest!'}
              </Typography>
            </Stack>
          </CardContent>
        </Card>

        <Typography variant="caption" color="text.secondary" display="block" sx={{ py: 4 }}>
          Shembull array reduce: {countByAge.toddler} programe për të vegjlit ·{' '}
          {countByAge.preschool} për parashkollorët. Prototip mësimor.
        </Typography>
      </Container>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
