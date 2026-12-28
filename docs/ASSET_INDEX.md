# 리소스 목록

로컬 원본은 `reference/Pokemon Essentials v22 2026-11-21/`에 있다. `Game.ini`에서 `Title=Pokemon Essentials v22`와 `Scripts=Data\Scripts.rxdata`를 확인했다. 날짜는 폴더명에 표기된 값이다.

## 확인한 원본 경로

아래 경로는 원본 폴더 기준이다. Phase 1에서는 디렉터리와 파일명, 일부 텍스트의 도입부만 확인했다.

| 용도 | 경로와 확인한 예시 |
| --- | --- |
| 포켓몬 | `Graphics/Pokemon/` 아래 `Front/`, `Back/`, `Icons/` 및 각 `shiny` 폴더. 앞모습 예시는 `Front/ABRA.png` |
| 캐릭터 | `Graphics/Characters/`, `Graphics/Trainers/` |
| 지형 | `Graphics/Tilesets/Caves.png`, `Graphics/Autotiles/Blue cave floor.png` |
| 맵 | `Data/Map001.rxdata`, `Data/MapInfos.rxdata`, `Data/Tilesets.rxdata`, `PBS/map_connections.txt`, `PBS/map_metadata.txt` |
| 아이콘과 UI | `Graphics/Icons/`, `Graphics/Items/`, `Graphics/UI/` |
| 전투와 연출 | `Graphics/Battlebacks/`, `Graphics/Battle animations/`, `PBS/Animations/Struggle.txt`. 필드 효과는 `Graphics/Animations/`에서 확인 |
| 소리 | `Audio/BGM/`, `Audio/BGS/`, `Audio/ME/`, `Audio/SE/`. BGM에서 `.mid`, SE에서 `.ogg` 표본 확인 |
| 포켓몬 데이터 | `PBS/pokemon.txt`, `PBS/pokemon_forms.txt`, `PBS/pokemon_metrics.txt` |
| 전투와 아이템 데이터 | `PBS/moves.txt`, `PBS/abilities.txt`, `PBS/types.txt`, `PBS/items.txt` |

포켓몬·기술·특성·타입·아이템 표본은 `[식별자]`와 `키 = 값`을 사용한다. 맵 연결은 쉼표로 구분한 행, 애니메이션 표본은 `[Move,STRUGGLE]`과 `<User>` 구획을 포함한다. 변환 전에 대상 형식을 개별 확인한다. `Data/`의 `.dat`와 `.rxdata` 내부 구조는 미검증이다.

원본은 Git과 웹 빌드에서 제외한다. 추후 선택한 리소스의 출처와 사용 조건을 확인하고, 필요한 파일만 별도 경로에 준비한다. 웹용 데이터의 역할은 [기술 구조](ARCHITECTURE.md)에 정리했다.

## Phase 1 화면

`web-game/src/assets/`의 `title.png`는 내장 imagegen으로 생성한 임시 배경이다. `wordmark.svg`와 `star.svg`는 각각 직접 작성한 제목과 파비콘이다. Essentials 파일은 사용하지 않는다.

<details>
<summary>title.png 생성 프롬프트</summary>

Create a full-bleed 16:9 landscape pixel art background for an original JRPG title screen, without any text. Meticulously crafted luminous 16-bit pixel art, crisp square pixel clusters, hand-placed highlights. Dreamy deep indigo starry sky fading into a vivid coral and peach sunset over a winding glittering lake, layered blue-violet mountains, puffy lavender clouds with tangerine edges on the sides, a distant hillside town of tiny warm glowing windows and a tall beautiful turreted castle on the right third. Center foreground on a grassy flower-strewn cliff, one small iconic original back-facing pixel traveler with windblown red scarf, tousled dark hair, tan backpack and boots, looking toward the horizon. Dark silhouetted pines frame both sides, tiny golden fireflies. Wide, epic depth and quiet wonder. Keep the upper central 55% of the width clear with dark rich cobalt sky, a few sparkling stars, negative space to add a logo later. Horizon 62% down, traveler centered at 77% down, about 15% image height. Fully illustrated edge to edge. No writing, letters, UI, logo, borders, watermarks, or existing characters.

</details>
