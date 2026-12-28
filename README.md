# another-trabler.github.io

브라우저용 2D RPG 프로젝트입니다. 현재는 Phaser 3로 정적 타이틀 화면을 표시합니다.

## 로컬 실행

Node.js 22.12 이상과 npm을 권장합니다. Node.js 26.13.0과 npm 11.20.0에서 확인했습니다.
Windows에서 nvm에 설치된 Node.js가 활성화되지 않았다면 먼저 `nvm use 26.13.0`을 실행합니다.

저장소 루트에서 다음 명령을 실행한 뒤 Vite가 출력하는 로컬 주소를 엽니다.

```sh
cd web-game
npm ci
npm run dev
```

최초 설치 또는 잠금 파일 변경 시 `npm ci`를 실행합니다. 개발 서버는 `Ctrl+C`로 종료합니다.

- `npm run typecheck`로 TypeScript를 검사합니다.
- `npm run build`로 타입 검사 후 정적 파일을 `web-game/dist/`에 생성합니다.
- `npm run preview`로 마지막 빌드를 로컬에서 확인합니다.

현재 실행과 빌드에 `reference/` 원본은 필요하지 않습니다.

## 프로젝트 문서

[개발 규칙](AGENTS.md) · [진행 현황](docs/PROGRESS.md) · [게임 기획](docs/GAME_DESIGN.md) · [기술 구조](docs/ARCHITECTURE.md) · [로드맵](docs/ROADMAP.md) · [리소스 목록](docs/ASSET_INDEX.md)
