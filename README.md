# 라스트 존 — 도커로 서비스하기

1인칭 3D 배틀로얄 총 게임입니다. 게임 페이지(`public/index.html`)와 인간 대전 서버(`server.js`)를 한 컨테이너로 띄웁니다.

- **AI 대전**: 혼자서 AI 7명과 2분 동안 버팁니다. 서버 연결 없이도 됩니다.
- **인간 대전**: 같은 주소로 접속해 "인간 대전"을 누른 사람이 정해진 인원(기본 7명)만큼 모이면 자동으로 시작합니다.
  원래 claude.ai 안에서만 되던 연결 기능을 이 서버가 대신합니다.
- 돈·무기 업그레이드·꾸미기는 각자의 기기(브라우저)에 저장됩니다.

## 실행

```bash
docker compose up -d --build
```

브라우저에서 `http://<서버 주소>:8083` 으로 접속합니다.

이미 올라가 있는 이미지를 쓰려면:

```bash
docker run -d --name last-zone -p 8083:8080 --restart unless-stopped gtkim8220/last-zone:latest
```

## 설정 (환경 변수)

| 이름 | 기본값 | 설명 |
| --- | --- | --- |
| `PORT` | `8080` | 컨테이너 안에서 듣는 포트 |
| `MIN_PLAYERS` | `7` | 인간 대전을 시작하는 인원 (2~12) |
| `MAX_PLAYERS` | `30` | 동시에 접속할 수 있는 최대 인원 |

예: 2명만 모여도 시작하게 하려면 `-e MIN_PLAYERS=2` 를 붙입니다.

## 구성

- `GET /` — 게임 페이지
- `GET /healthz` — 상태 확인 (`ok`)
- `WS /ws` — 각자 올린 상태(위치·총알·맞힌 양)를 모아 다른 모두에게 전해 줍니다.

## 참고

- 3D 그림(three.js)은 인터넷에서 불러오므로 접속하는 기기에 인터넷이 필요합니다.

## 🎖 Mixamo 군인 모델 (라스트 존 2.0 에서 가져온 모듈)

진짜 군인(군대 세트를 모두 입은 병사)은 서버에 `models/soldier.glb` 가 있으면 Mixamo 3D 모델과 서기·걷기·뛰기·조준·쓰러짐 애니메이션으로 나와요.
Mixamo 파일은 단독 배포가 허용되지 않아 저장소와 도커 이미지에는 넣지 않았어요. 파일이 없거나 화질 '낮음' · 중세 시대면 원래 모양 군인이에요.

- 모델 만드는 법은 [라스트 존 2.0](https://github.com/gtkim8220/last-zone-2.0) 의 "병사 모델 만들기"와 같아요.
- docker-compose.yml 옆 `models/` 폴더에 `soldier.glb` 를 넣고 `docker compose up -d`.
- `docker run` 으로 띄울 때는 `-v "$PWD/models:/app/models:ro"` 를 붙이세요.
