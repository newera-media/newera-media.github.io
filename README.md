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

## 홈 화면과 학습 시리즈

| 할 일 | 방법 |
| --- | --- |
| 글을 시리즈에 넣기 | 글 머리말에 `series: start`(또는 `work`, `build`) |
| 오른쪽 "추천 글"에 올리기 | 글 머리말에 `pick: true` |
| 시리즈 목차 고치기 | `_data/roadmap.yml`의 `lessons`. 글을 쓰면 `post`에 주소를 넣으면 링크가 됨 |

홈 맨 위 대표 글은 가장 최근 글이 자동으로 들어갑니다.

## 검색

- 헤더의 검색창이나 `/search/` 페이지에서 글을 찾을 수 있습니다.
- 빌드할 때 `search.json`에 글 제목, 설명, 태그, 본문이 모이고, 브라우저가 이 파일을 읽어 검색합니다. 따로 설정할 것은 없습니다.
