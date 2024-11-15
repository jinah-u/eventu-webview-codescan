describe('포인트 서비스', () => {
  describe('searchParams', () => {
    test('page: 1, perPage: 10 이면, => ?page=1&perPage=10', () => {
      const searchParams = new URLSearchParams();
      searchParams.append('page', `${1}`);
      searchParams.append('perPage', `${10}`);
      expect(searchParams.toString()).toEqual('page=1&perPage=10');
    });
  });
});
