#!/bin/bash
# Claude Code Stop Hook - 작업 완료 시 Slack 알림
# 이벤트: Claude Code가 응답을 완료하고 대기 상태로 돌아올 때 실행됨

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

# stop_reason 및 상세 정보 파싱
PARSED=$(echo "$INPUT" | python3 -c "
import sys, json

try:
  data = json.load(sys.stdin)
  reason = data.get('stop_reason', 'end_turn')

  reason_labels = {
    'end_turn': ('✅ 정상 완료', '모든 작업이 성공적으로 완료되었습니다.'),
    'tool_use': ('🔧 도구 사용 완료', '도구 실행 후 작업이 완료되었습니다.'),
    'max_tokens': ('⚠️ 토큰 한도 도달', '최대 토큰에 도달하여 중단되었습니다. 작업이 불완전할 수 있습니다.'),
    'stop_sequence': ('🛑 중단 시퀀스', '중단 시퀀스 감지로 완료되었습니다.'),
  }

  label, desc = reason_labels.get(reason, ('✅ 작업 완료', '작업이 완료되었습니다.'))

  # 사용량 정보
  usage = data.get('usage', {})
  input_tokens = usage.get('input_tokens', 0)
  output_tokens = usage.get('output_tokens', 0)
  total_tokens = input_tokens + output_tokens

  # 세션 정보
  session_id = data.get('session_id', '')
  turns = data.get('num_turns', 0)

  token_info = f'{total_tokens:,}토큰 사용 (입력: {input_tokens:,} / 출력: {output_tokens:,})' if total_tokens > 0 else ''
  turns_info = f'{turns}번의 작업' if turns > 0 else ''

  print(f'{label}|||{desc}|||{token_info}|||{turns_info}|||{session_id[:8] if session_id else \"\"}')
except Exception as e:
  print('✅ 작업 완료|||작업이 완료되었습니다.||||||')
" 2>/dev/null)

REASON_LABEL=$(echo "$PARSED" | cut -d'|' -f1)
REASON_DESC=$(echo "$PARSED" | cut -d'|' -f4)
TOKEN_INFO=$(echo "$PARSED" | cut -d'|' -f7)
TURNS_INFO=$(echo "$PARSED" | cut -d'|' -f10)
SESSION_SHORT=$(echo "$PARSED" | cut -d'|' -f13)

# 현재 시간 (한국 시간)
TIMESTAMP=$(TZ='Asia/Seoul' date '+%Y-%m-%d %H:%M:%S')

# 추가 정보 텍스트 구성
EXTRA_INFO="📁 $PROJECT_DIR"
if [ -n "$SESSION_SHORT" ]; then
  EXTRA_INFO="$EXTRA_INFO | 🔑 세션 $SESSION_SHORT…"
fi

# 사용량/턴 정보 블록 (있을 경우만)
STATS_TEXT=""
if [ -n "$TOKEN_INFO" ] && [ -n "$TURNS_INFO" ]; then
  STATS_TEXT="📊 $TURNS_INFO | $TOKEN_INFO"
elif [ -n "$TOKEN_INFO" ]; then
  STATS_TEXT="📊 $TOKEN_INFO"
elif [ -n "$TURNS_INFO" ]; then
  STATS_TEXT="📊 $TURNS_INFO"
fi

STATS_BLOCK=""
if [ -n "$STATS_TEXT" ]; then
  STATS_BLOCK=",
      {
        \"type\": \"context\",
        \"elements\": [
          {
            \"type\": \"mrkdwn\",
            \"text\": \"$STATS_TEXT\"
          }
        ]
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
          \"text\": \"$REASON_LABEL\",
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
            \"text\": \"*완료 상태*\n$REASON_LABEL\"
          }
        ]
      },
      {
        \"type\": \"section\",
        \"text\": {
          \"type\": \"mrkdwn\",
          \"text\": \"$REASON_DESC\"
        }
      }$STATS_BLOCK,
      {
        \"type\": \"divider\"
      },
      {
        \"type\": \"context\",
        \"elements\": [
          {
            \"type\": \"mrkdwn\",
            \"text\": \"⏰ $TIMESTAMP | $EXTRA_INFO\"
          }
        ]
      }
    ]
  }" > /dev/null 2>&1

exit 0
