import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const weeklyData = [
  { day: 'Mon', value: 65 },
  { day: 'Tue', value: 80 },
  { day: 'Wed', value: 45 },
  { day: 'Thu', value: 92 },
  { day: 'Fri', value: 70 },
  { day: 'Sat', value: 55 },
  { day: 'Sun', value: 38 },
];

const stats = [
  { label: 'Avg Calories', value: '334', unit: 'kcal' },
  { label: 'Active Days', value: '6', unit: 'days' },
  { label: 'Total Time', value: '8.5', unit: 'hrs' },
];

/**
 * WeeklyChart 컴포넌트
 * 주간 활동 바 차트 + 수치 요약
 */
function WeeklyChart() {
  const maxValue = Math.max(...weeklyData.map((d) => d.value));

  return (
    <Box sx={{ bgcolor: '#FFFFFF', borderRadius: '20px', p: 3, mb: 3 }}>
      <Typography
        sx={{
          fontSize: '0.75rem',
          fontWeight: 600,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: '#B8A898',
          mb: 2,
        }}
      >
        Weekly Activity
      </Typography>

      {/* 바 차트 */}
      <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 0.75, height: 80, mb: 0.5 }}>
        {weeklyData.map((d) => {
          const isMax = d.value === maxValue;
          return (
            <Box
              key={d.day}
              sx={{
                flex: 1,
                height: `${(d.value / maxValue) * 100}%`,
                bgcolor: isMax ? '#E8502A' : '#7EE85A',
                borderRadius: '4px 4px 0 0',
                minHeight: '8px',
                transition: 'opacity 0.2s',
                '&:hover': { opacity: 0.8 },
                cursor: 'pointer',
              }}
            />
          );
        })}
      </Box>

      {/* 요일 레이블 */}
      <Box sx={{ display: 'flex', gap: 0.75, mb: 3 }}>
        {weeklyData.map((d) => (
          <Box key={d.day} sx={{ flex: 1, textAlign: 'center' }}>
            <Typography sx={{ fontSize: '0.625rem', color: '#B8A898', fontWeight: 500 }}>
              {d.day}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* 요약 수치 */}
      <Box sx={{ display: 'flex', gap: 1 }}>
        {stats.map((stat, idx) => (
          <Box
            key={stat.label}
            sx={{
              flex: 1,
              textAlign: 'center',
              borderLeft: idx > 0 ? '1px solid #E8E0D0' : 'none',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 0.25 }}>
              <Typography sx={{ fontSize: '1.125rem', fontWeight: 700, color: '#3A2A1A', lineHeight: 1.2 }}>
                {stat.value}
              </Typography>
              <Typography sx={{ fontSize: '0.625rem', fontWeight: 500, color: '#B8A898' }}>
                {stat.unit}
              </Typography>
            </Box>
            <Typography sx={{ fontSize: '0.625rem', color: '#B8A898', mt: 0.25 }}>
              {stat.label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default WeeklyChart;
