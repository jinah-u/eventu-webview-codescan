import { styled } from '@mui/material';
import FeedCard from './component/FeedCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import React, { useState } from 'react';
import FeedScroll from './component/FeedScroll';
import { SearchEventResponse } from 'Search';

const FeedContainer = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.black90.main,
}));
const GradientBox = styled('div')<{ position: 'top' | 'bottom' }>(({ position }) => ({
  position: 'fixed',
  top: position === 'top' ? 0 : 'unset',
  bottom: position === 'bottom' ? 0 : 'unset',
  width: '100%',
  height: 'calc((100vh - (100vw * 1.4)) / 2)',
  background: `linear-gradient(${position === 'top' ? 0 : 180}deg, rgba(0, 0, 0, 0.00) 0%, rgba(0, 0, 0, 0.60) 80.43%)`,
  zIndex: 10,
  pointerEvents: 'none',
}));

const Feed = () => {
  return (
    <FeedContainer>
      <GradientBox position={'top'} />
      <FeedScroll />
      <GradientBox position={'bottom'} />
    </FeedContainer>
  );
};

export default Feed;
