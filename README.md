# 🌱 나의 작품 노트

코딩은 몰라도, **말로 설명해서** 게임과 3D 공간을 만들어요.
[Claude Code](https://claude.com/claude-code)와 함께 배우면서 만든 브라우저 작품들을 모아 둔 포트폴리오입니다.

**▶ 바로 보기: https://sunminwe-bot.github.io/my-arcade/**

## 작품

| 작품 | 설명 | 바로 열기 |
| --- | --- | --- |
| 🎅 크리스마스 벽돌깨기 | 산타 할아버지가 눈덩이를 던져 선물 상자를 깨면, 선물이 주머니로 쏙 들어가요. 스테이지가 오를수록 빨라지고, 최고 점수가 저장돼요. | [플레이](https://sunminwe-bot.github.io/my-arcade/my-arcade/game.html) |
| 🏮 젠 한지 3D 우리 집 | 한지 창호로 꾸민 아파트 3D 모형(three.js). 인형 보리가 방마다 집안일을 하고, 가구에 마우스를 올리면 제품 정보가 보여요. | [둘러보기](https://sunminwe-bot.github.io/my-arcade/3D/zen_hanji_interior.html) |
| 💌 연말 인사 카드 | 받는 사람마다 이름과 문구를 바꿔 쓰는 연말 인사 카드. | [열기](https://sunminwe-bot.github.io/my-arcade/card/index.html) |
| 🐵 자기소개 | 처음 만든 자기소개 페이지. | [열기](https://sunminwe-bot.github.io/my-arcade/first-test/intro.html) |

첫 화면(`index.html`)에서 작품 카드를 눌러 이동할 수 있고, 방명록도 남길 수 있어요.
방명록과 최고 점수는 브라우저의 `localStorage`에 저장되기 때문에, 다른 컴퓨터나 브라우저에서는 보이지 않아요.

## 내 컴퓨터에서 열기

설치할 것은 없어요. 폴더를 내려받은 뒤 `index.html`을 더블클릭하면 브라우저에서 바로 열려요.
3D 작품은 three.js를 인터넷(CDN)에서 불러오기 때문에 인터넷 연결이 필요해요.

## 폴더 구성

```
├── index.html          포트폴리오 첫 화면 (소개 · 작품 카드 · 방명록)
├── style.css           첫 화면 스타일
├── script.js           작품 목록(WORKS) · 카드 그리기 · 방명록
├── assets/
│   ├── site.css        모든 페이지가 함께 쓰는 상단 메뉴 스타일
│   └── site-nav.js     모든 페이지가 함께 쓰는 상단 메뉴 (MENU만 고치면 전체 반영)
├── my-arcade/
│   ├── game.html       크리스마스 벽돌깨기
│   ├── 벽돌깨기.html    벽돌깨기 이전 버전
│   └── NOTES.md        게임 조작법 · 규칙 · 수정 기록
├── 3D/
│   ├── zen_hanji_interior.html   젠 한지 3D 우리 집
│   └── PLAN.md                   3D 공간 기획 메모
├── card/index.html     연말 인사 카드
└── first-test/         처음 만든 연습 페이지들 (index.html, intro.html)
```

## 작품을 추가하거나 고치려면

- **첫 화면의 작품 카드:** `script.js` 맨 위의 `WORKS` 목록에 항목을 추가하거나 고치면 돼요.
- **상단 메뉴:** `assets/site-nav.js`의 `MENU` 목록을 고치면 모든 페이지에 한꺼번에 반영돼요.
- 고친 뒤 커밋하고 `git push`하면, 1~2분 안에 GitHub Pages 사이트에도 반영돼요.
