import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';
import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
import PoolIcon from '@mui/icons-material/Pool';
import SelfImprovementIcon from '@mui/icons-material/SelfImprovement';

const actions = [
  { id: 1, icon: <DirectionsRunIcon />, label: 'Running', color: '#E8502A', bg: '#FFF0EB' },
  { id: 2, icon: <DirectionsBikeIcon />, label: 'Cycling', color: '#55C435', bg: '#F0FAE8' },
  { id: 3, icon: <PoolIcon />, label: 'Swimming', color: '#0099B0', bg: '#E0F7FA' },
  { id: 4, icon: <SelfImprovementIcon />, label: 'Yoga', color: '#C07000', bg: '#FEF3E0' },
];

/**
 * QuickActions 컴포넌트
 * 빠른 운동 액션 선택 4열 그리드
 */
function QuickActions() {
  return (
    <Box sx={{ mb: 4 }}>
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
        Quick Actions
      </Typography>
      <Grid container spacing={1.5}>
        {actions.map((action) => (
          <Grid size={{ xs: 6, sm: 3 }} key={action.id}>
            <Card
              sx={{
                borderRadius: '12px',
                cursor: 'pointer',
                boxShadow: 'none',
                border: '1.5px solid #E8E0D0',
                bgcolor: '#FFFFFF',
                '&:hover': {
                  border: `1.5px solid ${action.color}`,
                  transform: 'translateY(-2px)',
                  boxShadow: `0 4px 12px ${action.color}22`,
                },
                transition: 'all 0.2s',
              }}
            >
              <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 }, textAlign: 'center' }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: '10px',
                    bgcolor: action.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 1,
                    color: action.color,
                    '& svg': { fontSize: '1.25rem' },
                  }}
                >
                  {action.icon}
                </Box>
                <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#3A2A1A' }}>
                  {action.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default QuickActions;
