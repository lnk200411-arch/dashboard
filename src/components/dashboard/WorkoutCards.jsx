import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';

const workouts = [
  {
    id: 1,
    title: 'Morning Routine',
    duration: '30 min',
    calories: '220 kcal',
    level: 'Beginner',
    bgcolor: '#7EE85A',
    color: '#FFFFFF',
    levelBg: 'rgba(0,0,0,0.12)',
  },
  {
    id: 2,
    title: 'Cardio Flow',
    duration: '45 min',
    calories: '380 kcal',
    level: 'Intermediate',
    bgcolor: '#E8502A',
    color: '#FFFFFF',
    levelBg: 'rgba(0,0,0,0.12)',
  },
  {
    id: 3,
    title: 'Strength Train',
    duration: '60 min',
    calories: '450 kcal',
    level: 'Advanced',
    bgcolor: '#F5F0E8',
    color: '#3A2A1A',
    levelBg: 'rgba(58,42,26,0.08)',
  },
];

/**
 * WorkoutCards 컴포넌트
 * 운동 루틴 카드 목록 3개
 */
function WorkoutCards() {
  return (
    <Box sx={{ mb: 3 }}>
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
        Workout Plans
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {workouts.map((workout) => (
          <Box
            key={workout.id}
            sx={{
              bgcolor: workout.bgcolor,
              borderRadius: '16px',
              p: 2,
              cursor: 'pointer',
              '&:hover': { opacity: 0.92, transform: 'translateX(3px)' },
              transition: 'all 0.2s',
            }}
          >
            <Typography sx={{ fontSize: '0.9375rem', fontWeight: 700, color: workout.color, mb: 1 }}>
              {workout.title}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <AccessTimeIcon sx={{ fontSize: '0.875rem', color: workout.color, opacity: 0.8 }} />
                <Typography sx={{ fontSize: '0.75rem', color: workout.color, opacity: 0.9 }}>
                  {workout.duration}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <LocalFireDepartmentIcon sx={{ fontSize: '0.875rem', color: workout.color, opacity: 0.8 }} />
                <Typography sx={{ fontSize: '0.75rem', color: workout.color, opacity: 0.9 }}>
                  {workout.calories}
                </Typography>
              </Box>
              <Box
                sx={{
                  ml: 'auto',
                  bgcolor: workout.levelBg,
                  borderRadius: '20px',
                  px: 1.25,
                  py: 0.25,
                }}
              >
                <Typography sx={{ fontSize: '0.6875rem', fontWeight: 600, color: workout.color }}>
                  {workout.level}
                </Typography>
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default WorkoutCards;
