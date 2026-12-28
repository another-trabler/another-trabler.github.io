# 진행 현황

## Phase 1 완료 · 2026-12-28

- 기존 `web-game/`에 TypeScript 6.0.3, Vite 8.4.6, Phaser 3.90.0과 npm 잠금 파일을 구성했다.
- 타이틀 캔버스와 HTML 제목을 표시한다. 플레이 가능한 콘텐츠는 없다. 기능별 다섯 디렉터리는 비어 있다.
- [Essentials v22 원본 위치와 표본](ASSET_INDEX.md)을 기록했다. 원본을 변경하거나 웹용으로 변환하지 않았다.

## 확인 결과

Windows, Node.js 26.13.0, npm 11.20.0에서 확인했다. [로컬 실행 방법](../README.md#로컬-실행)은 README에 있다.

| 검사 | 결과 |
| --- | --- |
| 의존성 | `npm install`로 설치. 잠금 파일은 `npm ci --dry-run --offline`으로 모의 확인 |
| `npm run typecheck`, `npm run build` | 통과. 정적 파일을 `web-game/dist/`에 생성 |
| `npm run dev`, `npm run preview` | Chrome에서 작은 창과 최대화한 창에 배경·제목이 표시되고 중앙 정렬 유지 |
| 로컬 HTTP 응답 | 확인한 개발 파일과 전체 빌드 파일이 200을 반환. 미리보기 응답 본문과 빌드 파일 일치 |

## 주의 사항과 남은 작업

- Phaser 포함 JS가 압축 전 약 1.19 MB, gzip 약 319 kB로 Vite의 500 kB 청크 경고가 발생한다. 타이틀 배경은 약 2.20 MB다.
- Phaser 3의 타입 선언에서 `ActiveXObject`를 참조하므로 `skipLibCheck`를 사용한다. 앱 코드는 `strict`로 검사한다.
- 실제 모바일 기기, 다른 브라우저와 외부 호스팅은 미검증이다. 자동화된 게임 동작 테스트는 아직 없다.
- 탐험, 배틀, 스토리, 저장, 데이터 변환은 모두 미구현이다. 다음 요청 시 [Phase 2 제안](ROADMAP.md)에 따라 작은 테스트 맵의 표시부터 검토한다.
