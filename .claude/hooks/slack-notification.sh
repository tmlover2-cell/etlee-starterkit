#!/bin/bash
# Claude Code Notification Hook - 권한 요청 시 Slack 알림
# 이벤트: Claude Code가 사용자 승인이 필요한 작업을 요청할 때 실행됨

# 프로젝트 루트의 .env.local에서 SLACK_WEBHOOK_URL 로드
PROJECT_DIR="${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "$0")/../.." && pwd)}"
ENV_FILE="$PROJECT_DIR/.env.local"

if [ -f "$ENV_FILE" ]; then
  SLACK_WEBHOOK_URL=$(grep '^SLACK_WEBHOOK_URL=' "$ENV_FILE" | cut -d '=' -f2- | tr -d '"' | tr -d "'")
fi

# Webhook URL이 없거나 placeholder면 종료
if [ -z "$SLACK_WEBHOOK_URL" ] || [[ "$SLACK_WEBHOOK_URL" == *"YOUR/WEBHOOK"* ]]; then
  exit 0
fi

# stdin에서 Claude Code가 전달한 JSON 읽기
INPUT=$(cat)

# 프로젝트명 추출
PROJECT_NAME=$(basename "$PROJECT_DIR")

# 메시지 및 툴 정보 파싱 (python3 사용)
PARSED=$(echo "$INPUT" | python3 -c "
import sys, json, re

try:
  data = json.load(sys.stdin)
  msg = data.get('message', '권한 요청이 있습니다.')
  title = data.get('title', '')

  # 툴 종류 감지
  tool_type = '알 수 없는 작업'
  tool_detail = ''

  tool_patterns = [
    (r'Bash|bash|shell|command', '🖥️ 터미널 명령 실행'),
    (r'Write|파일 생성|파일 쓰기', '📝 파일 생성/수정'),
    (r'Edit|편집', '✏️ 파일 편집'),
    (r'Read|파일 읽기', '📖 파일 읽기'),
    (r'Glob|파일 검색', '🔍 파일 검색'),
    (r'Grep|내용 검색', '🔎 내용 검색'),
    (r'Agent|서브에이전트', '🤖 서브에이전트 실행'),
    (r'WebFetch|웹 요청', '🌐 웹 요청'),
    (r'git', '📦 Git 작업'),
  ]

  combined = (title + ' ' + msg).lower()
  for pattern, label in tool_patterns:
    if re.search(pattern, combined, re.IGNORECASE):
      tool_type = label
      break

  # 명령어 추출 (Bash 명령의 경우)
  cmd_match = re.search(r'\`([^\`]+)\`', msg)
  if cmd_match:
    tool_detail = cmd_match.group(1)[:80]

  print(f'{tool_type}|||{tool_detail}|||{msg[:200]}')
except Exception as e:
  print(f'권한 요청|||||||권한 요청이 있습니다.')
" 2>/dev/null)

TOOL_TYPE=$(echo "$PARSED" | cut -d'|' -f1)
TOOL_DETAIL=$(echo "$PARSED" | cut -d'|' -f4)
MESSAGE=$(echo "$PARSED" | cut -d'|' -f7)

# 현재 시간 (한국 시간)
TIMESTAMP=$(TZ='Asia/Seoul' date '+%Y-%m-%d %H:%M:%S')

# 툴 상세 블록 (있을 경우만)
DETAIL_BLOCK=""
if [ -n "$TOOL_DETAIL" ]; then
  DETAIL_BLOCK=",
      {
        \"type\": \"section\",
        \"text\": {
          \"type\": \"mrkdwn\",
          \"text\": \"*요청 명령:*\n\`\`\`$TOOL_DETAIL\`\`\`\"
        }
      }"
fi

# Slack에 알림 전송
curl -s -X POST "$SLACK_WEBHOOK_URL" \
  -H "Content-Type: application/json" \
  -d "{
    \"blocks\": [
      {
        \"type\": \"header\",
        \"text\": {
          \"type\": \"plain_text\",
          \"text\": \"🔔 Claude Code 권한 요청\",
          \"emoji\": true
        }
      },
      {
        \"type\": \"section\",
        \"fields\": [
          {
            \"type\": \"mrkdwn\",
            \"text\": \"*프로젝트*\n$PROJECT_NAME\"
          },
          {
            \"type\": \"mrkdwn\",
            \"text\": \"*요청 유형*\n$TOOL_TYPE\"
          }
        ]
      },
      {
        \"type\": \"section\",
        \"text\": {
          \"type\": \"mrkdwn\",
          \"text\": \"*요청 내용:*\n$MESSAGE\"
        }
      }$DETAIL_BLOCK,
      {
        \"type\": \"divider\"
      },
      {
        \"type\": \"context\",
        \"elements\": [
          {
            \"type\": \"mrkdwn\",
            \"text\": \"⏰ $TIMESTAMP | 📁 $PROJECT_DIR\"
          }
        ]
      }
    ]
  }" > /dev/null 2>&1

exit 0
