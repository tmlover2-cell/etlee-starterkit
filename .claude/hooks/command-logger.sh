#!/bin/bash
# Claude Code PreToolUse Hook - Bash 명령어 실행 로깅
# 이벤트: Claude Code가 Bash 명령어를 실행하기 직전에 호출됨

PROJECT_DIR="${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "$0")/../.." && pwd)}"
LOG_DIR="$PROJECT_DIR/log"
LOG_FILE="$LOG_DIR/command.log"

mkdir -p "$LOG_DIR"

INPUT=$(cat)

PARSED=$(echo "$INPUT" | python3 -c "
import sys, json
try:
  data = json.load(sys.stdin)
  command = data.get('tool_input', {}).get('command', '').strip()
  command_oneline = command.replace('\n', ' ; ')
  session_id = data.get('session_id', 'unknown')
  session_short = session_id[:8] if session_id else 'unknown'
  print(f'{session_short}|||{command_oneline}')
except Exception:
  print('unknown|||')
" 2>/dev/null)

SESSION_SHORT=$(echo "$PARSED" | cut -d'|' -f1)
COMMAND=$(echo "$PARSED" | cut -d'|' -f4)

TIMESTAMP=$(TZ='Asia/Seoul' date '+%Y-%m-%d %H:%M:%S')

# 로그 로테이션 (10MB 초과 시)
MAX_SIZE_BYTES=$((10 * 1024 * 1024))
if [ -f "$LOG_FILE" ]; then
  FILE_SIZE=$(stat -f%z "$LOG_FILE" 2>/dev/null || stat -c%s "$LOG_FILE" 2>/dev/null || echo 0)
  if [ "$FILE_SIZE" -gt "$MAX_SIZE_BYTES" ]; then
    ROTATE_TS=$(TZ='Asia/Seoul' date '+%Y%m%d_%H%M%S')
    mv "$LOG_FILE" "${LOG_FILE%.log}_${ROTATE_TS}.log"
  fi
fi

if [ -n "$COMMAND" ]; then
  printf '[%s KST] [%s] $ %s\n' "$TIMESTAMP" "$SESSION_SHORT" "$COMMAND" >> "$LOG_FILE"
fi

exit 0
