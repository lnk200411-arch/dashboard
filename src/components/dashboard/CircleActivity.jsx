import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';

const circles = [
  { id: 1, name: 'Morning Crew', members: 12, progress: 78, color: '#7EE85A' },
  { id: 2, name: 'Cardio Squad', members: 8, progress: 55, color: '#E8502A' },
  { id: 3, name: 'Yoga Friends', members: 15, progress: 91, color: '#F4A07A' },
  { id: 4, name: 'Night Runners', members: 6, progress: 33, color: '#0099B0' },
];

/**
 * CircleActivity 컴포넌트
 * 그룹 활동 목록 + 진행률 표시
 */
function CircleActivity() {
  return (
    <Box sx={{ bgcolor: '#FFFFFF', borderRadius: '20px', p: 3 }}>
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
        Circle Activity
      </Typography>

      {circles.map((circle) => (
        <Box key={circle.id} sx={{ mb: 2.5, '&:last-child': { mb: 0 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.75 }}>
            <Avatar
              sx={{
                width: 32,
                height: 32,
                bgcolor: circle.color,
                fontSize: '0.75rem',
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {circle.name.charAt(0)}
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
                <Typography sx={{ fontSize: '0.8125rem', fontWeight: 600, color: '#3A2A1A' }}>
                  {circle.name}
                </Typography>
                <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, color: circle.color }}>
                  {circle.progress}%
                </Typography>
              </Box>
              {/* 진행률 바 */}
              <Box sx={{ height: 6, bgcolor: '#F5F0E8', borderRadius: 3, overflow: 'hidden' }}>
                <Box
                  sx={{
                    height: '100%',
                    width: `${circle.progress}%`,
                    bgcolor: circle.color,
                    borderRadius: 3,
                  }}
                />
              </Box>
            </Box>
          </Box>
          <Typography sx={{ fontSize: '0.6875rem', color: '#B8A898', pl: '44px' }}>
            {circle.members} members
          </Typography>
        </Box>
      ))}
    </Box>
  );
}

export default CircleActivity;
