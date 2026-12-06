# newera-media.github.io

ai 시대에서 살아남기 위한 필수 활용 가이드, 뉴에라 미디어와 함께 공부하세요.

Claude 등 AI 도구의 기능과 활용법을 공부한 기록을 올리는 Jekyll 블로그입니다. GitHub Pages가 `main` 브랜치를 빌드해 <https://newera-media.github.io> 에 배포합니다.

## 글 쓰기

`_posts/YYYY-MM-DD-영문-슬러그.md` 파일을 만들고 맨 위에 아래 형식을 넣습니다.

```yaml
---
title: "글 제목"
description: "검색 결과와 글 목록에 보일 한두 문장 요약"
date: 2026-12-06 22:00:00 +0900
categories: [Claude]
tags: [Claude, 프로젝트]
---
```

## 설정 (`_config.yml`)

| 항목 | 설명 |
| --- | --- |
| `author.email` | 연락처 페이지에 표시할 이메일. 비우면 표시하지 않음 |
| `google_adsense` | AdSense 게시자 ID(`ca-pub-...`). 넣으면 모든 페이지에 AdSense 코드 삽입 |
| `webmaster_verifications.google` | Google Search Console 확인 코드 |
| `url` | 개인 도메인을 연결하면 그 주소로 변경하고 루트에 `CNAME` 파일 추가 |

## 로컬 미리 보기

```bash
bundle install
bundle exec jekyll serve
```

## 홈 화면 내용 고치기

| 파일 | 홈 화면에서 바뀌는 곳 |
| --- | --- |
| `_data/roadmap.yml` | 상단 "무엇을 하고 싶으세요?" 카드와 "AI 학습 로드맵"의 단계·강의 목록. 강의 글을 올리면 `post`에 주소를 넣으면 "곧 공개"가 "읽기"로 바뀜 |

"최신 글"과 전광판은 `_posts`의 글로 자동으로 채워집니다.
