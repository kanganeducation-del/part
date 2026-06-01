정규반 부담임 근무자 교육 페이지 사용 안내

1. 실행 파일
- index.html: 근무자 교육프로그램 선택 첫 화면
- staff-edu.html: 교육 진행 페이지
- admin-results.html: 제출 결과 관리자 확인 페이지
- google-apps-script.gs: Google Sheets 결과 저장용 Apps Script 코드
- GITHUB-PAGES-GOOGLE-SHEETS-SETUP.txt: GitHub Pages 업로드 및 Google Sheets 연동 안내

2. 시연 방법
- 이 폴더 전체를 다른 컴퓨터로 복사한 뒤 index.html을 더블클릭하면 교육 선택 화면을 볼 수 있습니다.
- 선택 화면에서 "부담임 근무자 교육" 또는 "순찰파트 교육"을 선택해 이동합니다.
- AI 음성을 만든 뒤 audio 폴더에 chapter-01.mp3부터 chapter-06.mp3까지 넣으면 자동 연결됩니다.
- 각 챕터는 음성을 끝까지 들어야 다음 챕터로 이동할 수 있습니다.
- 테스트가 필요할 때는 이름을 "강안테스트"로 입력하면 테스트용 음성 완료 처리 버튼이 표시됩니다.

3. 결과 확인
- 학습자가 마지막 객관식 테스트를 제출하면 점수와 문항별 정오답이 브라우저에 저장됩니다.
- 같은 컴퓨터, 같은 브라우저에서 admin-results.html을 열고 관리자 암호 5205를 입력하면 제출 결과를 확인할 수 있습니다.
- 관리자 페이지에서 CSV 또는 JSON으로 결과를 내려받을 수 있습니다.
- 교육 페이지 상단의 "관리자 결과 확인" 버튼으로 관리자 페이지로 이동할 수 있습니다.
- 다른 파트 교육 링크는 staff-edu.html과 admin-results.html 안의 partPrograms 목록에 이름과 주소를 추가하면 상단 버튼으로 표시됩니다.
- 교육 선택 첫 화면에 새 파트를 추가하려면 index.html 안의 programs 목록에 이름과 주소를 추가하면 됩니다.

4. 중요한 제한사항
- 현재 버전은 서버 없이 동작하는 정적 HTML 시연용입니다.
- staff-edu.html의 GOOGLE_SHEETS_WEB_APP_URL을 설정하지 않으면 결과는 제출한 컴퓨터/브라우저에만 저장됩니다.
- 여러 컴퓨터의 결과를 한곳에서 관리하려면 GITHUB-PAGES-GOOGLE-SHEETS-SETUP.txt 안내에 따라 Google Sheets 연동을 완료해야 합니다.
