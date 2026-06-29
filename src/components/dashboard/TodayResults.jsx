import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

const results = [
  { label: 'Steps', value: '8,432', unit: 'steps', color: '#7EE85A', pct: 84 },
  { label: 'Calories', value: '1,240', unit: 'kcal', color: '#E8502A', pct: 62 },
  { label: 'Sleep', value: '7.5', unit: 'hrs', color: '#F4A07A', pct: 94 },
  { label: 'Water', value: '2.1', unit: 'L', color: '#0099B0', pct: 70 },
];

/**
 * TodayResults 컴포넌트
 * 오늘의 건강 수치 요약 + More 버튼
 */
function TodayResults() {
  return (
    <Box sx={{ bgcolor: '#FFFFFF', borderRadius: '20px', p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography
          sx={{
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#B8A898',
          }}
        >
          Today Results
        </Typography>
        <Button
          size='small'
          sx={{
            borderRadius: '20px',
            border: '1.5px solid #E8502A',
            color: '#E8502A',
            fontSize: '0.75rem',
            fontWeight: 700,
            px: 1.5,
            minHeight: 'unset',
            py: 0.25,
            '&:hover': { bgcolor: '#E8502A', color: '#FFFFFF', border: '1.5px solid #E8502A' },
            transition: 'all 0.2s',
          }}
        >
          More
        </Button>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {results.map((result) => (
          <Box key={result.label}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mb: 0.75 }}>
              <Typography sx={{ fontSize: '0.8125rem', fontWeight: 600, color: '#3A2A1A' }}>
                {result.label}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.5 }}>
                <Typography component='span' sx={{ fontSize: '1rem', fontWeight: 700, color: '#3A2A1A' }}>
                  {result.value}
                </Typography>
                <Typography component='span' sx={{ fontSize: '0.6875rem', color: '#B8A898' }}>
                  {result.unit}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ height: 6, bgcolor: '#F5F0E8', borderRadius: 3, overflow: 'hidden' }}>
              <Box
                sx={{
                  height: '100%',
                  width: `${result.pct}%`,
                  bgcolor: result.color,
                  borderRadius: 3,
                }}
              />
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default TodayResults;
