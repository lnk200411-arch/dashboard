import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

/**
 * HeroSection 컴포넌트
 * 대시보드 상단 메인 히어로 배너
 */
function HeroSection() {
  return (
    <Box
      sx={{
        bgcolor: '#7EE85A',
        borderRadius: '20px',
        p: 3,
        mb: 4,
        position: 'relative',
        overflow: 'hidden',
        minHeight: '160px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
      }}
    >
      {/* 배경 장식 */}
      <Box
        sx={{
          position: 'absolute',
          right: -50,
          top: -50,
          width: 200,
          height: 200,
          borderRadius: '50%',
          bgcolor: 'rgba(255,255,255,0.15)',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          right: 80,
          bottom: -70,
          width: 160,
          height: 160,
          borderRadius: '50%',
          bgcolor: 'rgba(255,255,255,0.1)',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          left: -30,
          top: -30,
          width: 120,
          height: 120,
          borderRadius: '50%',
          bgcolor: 'rgba(232,80,42,0.15)',
          pointerEvents: 'none',
        }}
      />

      {/* 콘텐츠 */}
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        <Typography
          sx={{
            fontSize: { xs: '1.5rem', md: '2rem' },
            fontWeight: 800,
            color: '#FFFFFF',
            lineHeight: 1.2,
            mb: 1,
            maxWidth: '280px',
          }}
        >
          Your suggestions for today
        </Typography>
        <Typography
          sx={{
            fontSize: '0.875rem',
            color: 'rgba(255,255,255,0.85)',
            mb: 2.5,
          }}
        >
          Stay consistent and reach your fitness goals
        </Typography>
        <Button
          variant='contained'
          sx={{
            bgcolor: '#E8502A',
            color: '#FFFFFF',
            borderRadius: '24px',
            px: 3,
            py: 0.75,
            fontWeight: 700,
            fontSize: '0.875rem',
            boxShadow: 'none',
            '&:hover': { bgcolor: '#C03A18', boxShadow: 'none' },
          }}
        >
          Get started
        </Button>
      </Box>
    </Box>
  );
}

export default HeroSection;
