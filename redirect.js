(async function () {
  // 현재 스크립트의 경로 추출
  const currentScript = document.currentScript || {};
  const currentScriptUrl = currentScript.src; // 현재 스크립트의 절대 경로
  const currentDir = currentScriptUrl.substring(0, currentScriptUrl.lastIndexOf('/')); // 현재 디렉토리 경로

  // 정규식을 통해 로드할 파일 필터링 (main*.js)
  const scriptRegex = /^main.*\.js$/;

  // 파일 리스트를 가져오는 함수 (API 엔드포인트로 가정)
  async function fetchFileList() {
    try {
      const response = await fetch(`${currentDir}/file-list.json`); // 파일 리스트를 제공하는 JSON
      if (!response.ok) throw new Error('파일 리스트를 가져올 수 없습니다.');
      return await response.json(); // 파일 리스트 (배열 형태)
    } catch (error) {
      console.error(error);
      return [];
    }
  }

  // 동적으로 스크립트 로드
  function loadScript(scriptName) {
    const script = document.createElement('script');
    script.src = `${currentDir}/${scriptName}`;
    script.type = 'text/javascript';
    script.async = true;

    script.onload = () => console.log(`${scriptName} 로드 완료.`);
    script.onerror = () => console.error(`${scriptName} 로드 실패.`);

    document.head.appendChild(script);
  }

  // 파일 리스트에서 정규식에 맞는 파일 로드
  const fileList = await fetchFileList();
  fileList
    .filter((file) => scriptRegex.test(file)) // 정규식으로 파일 필터링
    .forEach(loadScript); // 필터링된 파일 로드
})();