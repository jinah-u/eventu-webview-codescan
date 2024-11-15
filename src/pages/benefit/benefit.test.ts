describe('혜택 페이지 단위 테스트', () => {
  describe('오늘의 미션 완료 버튼 분기 테스트', () => {
    const status = [
      { disabled: false, completed: false, expect: '완료 보상받기' },
      { disabled: false, completed: true, expect: '내일 다시 만나요' },
      { disabled: true, completed: false, expect: '완료 보상받기' },
    ];
    const testFn = ({ disabled, completed }: { disabled: boolean; completed: boolean }) => {
      if (completed) {
        return '내일 다시 만나요';
      } else {
        if (disabled) {
          return '완료 보상받기';
        } else {
          return '완료 보상받기';
        }
      }
    };
    status.forEach(({ disabled, completed, expect: expectTxt }) => {
      test(`완료버튼 ${disabled || completed ? '비활성화' : '활성화'}, 보상 수령 ${completed ? '완료' : '미수령'} 일때 문구는 ${expectTxt}`, () => {
        expect(testFn({ disabled, completed })).toEqual(expectTxt);
      });
    });
  });
});
