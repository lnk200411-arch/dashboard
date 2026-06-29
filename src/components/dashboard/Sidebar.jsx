import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import DashboardIcon from '@mui/icons-material/Dashboard';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import FavoriteIcon from '@mui/icons-material/Favorite';
import GroupIcon from '@mui/icons-material/Group';
import PeopleIcon from '@mui/icons-material/People';
import SettingsIcon from '@mui/icons-material/Settings';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

const menuItems = [
  { icon: <DashboardIcon />, label: 'Dashboard', active: true },
  { icon: <FitnessCenterIcon />, label: 'Trainings', active: false },
  { icon: <FavoriteIcon />, label: 'Health', active: false },
  { icon: <GroupIcon />, label: 'Circles', active: false },
  { icon: <PeopleIcon />, label: 'Friends', active: false },
];

const bottomMenuItems = [
  { icon: <AddCircleOutlineIcon />, label: 'Additional', active: false },
  { icon: <SettingsIcon />, label: 'Settings', active: false },
];

/**
 * Sidebar 컴포넌트
 * 대시보드 좌측 네비게이션 사이드바
 */
function Sidebar() {
  return (
    <Box
      sx={{
        width: '210px',
        minHeight: '100vh',
        bgcolor: '#7EE85A',
        p: 3,
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        flexShrink: 0,
        borderRadius: '0 20px 20px 0',
      }}
    >
      {/* 로고 */}
      <Box sx={{ mb: 4 }}>
        <Typography
          sx={{
            fontSize: '1.25rem',
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '-0.02em',
          }}
        >
          FitPulse
        </Typography>
      </Box>

      {/* 사용자 프로필 */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
        <Avatar sx={{ width: 44, height: 44, bgcolor: '#E8502A', fontWeight: 700, fontSize: '0.875rem' }}>
          NK
        </Avatar>
        <Box>
          <Typography sx={{ fontSize: '0.875rem', fontWeight: 700, color: '#FFFFFF', lineHeight: 1.3 }}>
            Nam Kyoung
          </Typography>
          <Chip
            label='PRO'
            size='small'
            sx={{
              bgcolor: '#E8502A',
              color: '#FFFFFF',
              fontSize: '0.625rem',
              fontWeight: 700,
              height: '18px',
              mt: 0.25,
            }}
          />
        </Box>
      </Box>

      {/* 메인 메뉴 */}
      <Box sx={{ flex: 1 }}>
        {menuItems.map((item) => (
          <Box
            key={item.label}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              py: 1.5,
              px: 1,
              borderRadius: '8px',
              cursor: 'pointer',
              bgcolor: item.active ? 'rgba(255,255,255,0.25)' : 'transparent',
              mb: 0.5,
              '&:hover': { bgcolor: 'rgba(255,255,255,0.15)' },
              transition: 'background 0.15s',
            }}
          >
            <Box sx={{ color: '#FFFFFF', display: 'flex', '& svg': { fontSize: '1.1rem' } }}>
              {item.icon}
            </Box>
            <Typography
              sx={{
                fontSize: '0.9375rem',
                fontWeight: item.active ? 700 : 500,
                color: '#FFFFFF',
              }}
            >
              {item.label}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* 하단 메뉴 */}
      <Box>
        {bottomMenuItems.map((item) => (
          <Box
            key={item.label}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              py: 1.5,
              px: 1,
              borderRadius: '8px',
              cursor: 'pointer',
              mb: 0.5,
              '&:hover': { bgcolor: 'rgba(255,255,255,0.15)' },
              transition: 'background 0.15s',
            }}
          >
            <Box sx={{ color: 'rgba(255,255,255,0.75)', display: 'flex', '& svg': { fontSize: '1.1rem' } }}>
              {item.icon}
            </Box>
            <Typography sx={{ fontSize: '0.9375rem', fontWeight: 500, color: 'rgba(255,255,255,0.75)' }}>
              {item.label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default Sidebar;
