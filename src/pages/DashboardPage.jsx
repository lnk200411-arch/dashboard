import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';
import IconButton from '@mui/material/IconButton';
import Grid from '@mui/material/Grid';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import Sidebar from '../components/dashboard/Sidebar';
import HeroSection from '../components/dashboard/HeroSection';
import QuickActions from '../components/dashboard/QuickActions';
import CircleActivity from '../components/dashboard/CircleActivity';
import WeeklyChart from '../components/dashboard/WeeklyChart';
import WorkoutCards from '../components/dashboard/WorkoutCards';
import TodayResults from '../components/dashboard/TodayResults';

/**
 * DashboardPage 컴포넌트
 * 피트니스 대시보드 메인 페이지
 */
function DashboardPage() {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#F5F0E8' }}>
      {/* 사이드바 */}
      <Sidebar />

      {/* 메인 콘텐츠 */}
      <Box sx={{ flex: 1, p: { xs: 2, md: 3 }, overflow: 'auto' }}>
        {/* 상단 헤더 */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 4,
          }}
        >
          <Typography
            variant='h1'
            sx={{ color: '#E8502A', fontSize: { xs: '1.25rem', md: '1.5rem' } }}
          >
            Dashboard
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <IconButton size='small' sx={{ color: '#3A2A1A' }}>
              <NotificationsNoneIcon fontSize='small' />
            </IconButton>
            <IconButton size='small' sx={{ color: '#3A2A1A' }}>
              <MailOutlineIcon fontSize='small' />
            </IconButton>
            <IconButton size='small' sx={{ color: '#3A2A1A', mr: 1 }}>
              <FullscreenIcon fontSize='small' />
            </IconButton>
            <AvatarGroup
              max={3}
              sx={{ '& .MuiAvatar-root': { width: 30, height: 30, fontSize: '0.75rem', border: '2px solid #F5F0E8' } }}
            >
              <Avatar sx={{ bgcolor: '#7EE85A', fontWeight: 700 }}>A</Avatar>
              <Avatar sx={{ bgcolor: '#E8502A', fontWeight: 700 }}>B</Avatar>
              <Avatar sx={{ bgcolor: '#F4A07A', fontWeight: 700 }}>C</Avatar>
            </AvatarGroup>
          </Box>
        </Box>

        {/* 2단 그리드 */}
        <Grid container spacing={3}>
          {/* 좌측 7/12 */}
          <Grid size={{ xs: 12, md: 7 }}>
            <HeroSection />
            <QuickActions />
            <CircleActivity />
          </Grid>

          {/* 우측 5/12 */}
          <Grid size={{ xs: 12, md: 5 }}>
            <WeeklyChart />
            <WorkoutCards />
            <TodayResults />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default DashboardPage;
