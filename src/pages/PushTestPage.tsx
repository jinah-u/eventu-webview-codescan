import { Box, Container, MenuItem, TextField } from '@mui/material';
import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

type PushTypeCode =
  | 'interestKeyword'
  | 'eventWinner'
  | 'endlineEvent'
  | 'newMagazine'
  | 'getSchedulePoint'
  | 'newLuckyPrize'
  | 'luckyPrizeWinner'
  | 'expirePoint'
  | 'notice'
  | 'qna'
  | 'monthlyEventWinner'
  | 'newMonthlyEvent'
  | 'eventApplyCount';
type SendType = 'topic' | 'token';
interface PushType {
  pushTypeId: number;
  pushTypeName: string;
  sendType: string;
}
interface PushRequest {
  pushTypeId: number;
  title: string;
  targetIdRequire: boolean;
  memberIdRequire: boolean;
  memberIds?: number[];
  targetId?: number;
  subtitle?: string;
  body?: string;
  keyword?: string;
  pageMoveUrl?: string;
  notificationIconUrl?: string;
  notificationBannerImgUrl?: string;
}
type PushRequestRecord = Record<PushTypeCode, PushRequest>;
const PushTestPage = () => {
  const [pushRequest, setPushRequest] = useState<PushRequest>();
  const [currentPushTypeCode, setCurrentPushTypeCode] = useState<PushTypeCode>();
  const [preset, _] = useState<PushRequestRecord>({
    interestKeyword: {
      pushTypeId: 1,
      title: '관심 브랜드/경품 신규 이벤트 등록',
      targetIdRequire: true,
      memberIdRequire: false,
      targetId: 1,
    },
    eventWinner: {
      pushTypeId: 2,
      title: '상시이벤트 당첨자 발표',
      targetIdRequire: true,
      memberIdRequire: false,
      targetId: 1,
    },
    endlineEvent: {
      pushTypeId: 3,
      title: '상시이벤트 마감임박',
      targetIdRequire: true,
      memberIdRequire: false,
      targetId: 1,
    },
    newMagazine: {
      pushTypeId: 5,
      title: '신규 매거진 등록',
      targetIdRequire: false,
      memberIdRequire: false,
    },
    getSchedulePoint: {
      pushTypeId: 6,
      title: '적립 예정 포인트 획득',
      targetIdRequire: false,
      memberIdRequire: true,
      memberIds: [197],
    },
    newLuckyPrize: {
      pushTypeId: 7,
      title: '신규 행운경품 등록',
      targetIdRequire: false,
      memberIdRequire: false,
    },
    luckyPrizeWinner: {
      pushTypeId: 8,
      title: '행운경품 당첨자 발표',
      targetIdRequire: true,
      targetId: 1,
      memberIdRequire: false,
    },
    expirePoint: {
      pushTypeId: 9,
      title: '소멸 예정 포인트',
      targetIdRequire: false,
      memberIdRequire: true,
      memberIds: [197],
    },
    notice: {
      pushTypeId: 10,
      title: '공지사항',
      targetIdRequire: false,
      memberIdRequire: false,
    },
    qna: {
      pushTypeId: 11,
      title: '1:1문의',
      targetIdRequire: false,
      memberIdRequire: true,
      memberIds: [197],
    },
    monthlyEventWinner: {
      pushTypeId: 12,
      title: '경품이벤트 당첨자 발표',
      targetIdRequire: true,
      targetId: 1,
      memberIdRequire: false,
    },
    newMonthlyEvent: {
      pushTypeId: 13,
      title: '신규 경품이벤트 등록',
      targetIdRequire: false,
      memberIdRequire: false,
    },
    eventApplyCount: {
      pushTypeId: 14,
      title: '작성 이벤트 참여자수 달성',
      targetIdRequire: false,
      memberIdRequire: true,
      memberIds: [197],
    },
  });
  const { data: pushTypes } = useQuery<unknown, unknown, PushType[]>({
    queryKey: [],
    queryFn: () => {},
  });
  const pushTypeCodes: PushTypeCode[] = [
    'interestKeyword',
    'qna',
    'notice',
    'getSchedulePoint',
    'expirePoint',
    'endlineEvent',
    'monthlyEventWinner',
    'newMonthlyEvent',
    'eventWinner',
    'newMagazine',
    'luckyPrizeWinner',
    'newLuckyPrize',
    'eventApplyCount',
  ];

  return (
    <Container style={{ padding: 20, display: 'grid', gap: 20 }}>
      <Box>
        <TextField
          style={{ width: '100%' }}
          id={'pushTypeCode'}
          select
          label={'푸시 유형 코드'}
          value={currentPushTypeCode}
          onChange={event => {
            let code = event.target.value as PushTypeCode;
            setPushRequest(preset[code]);
          }}>
          {pushTypeCodes.map(preset => (
            <MenuItem key={preset} value={preset}>
              {preset}
            </MenuItem>
          ))}
        </TextField>
      </Box>
      {pushRequest && (
        <Box>
          <TextField
            style={{ width: '100%' }}
            id={'title'}
            label={'제목'}
            value={pushRequest.title}></TextField>
        </Box>
      )}
    </Container>
  );
};
export default PushTestPage;
