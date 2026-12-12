#!/usr/bin/env bash
# Release-candidate preview: builds a THROW-AWAY copy with the Arabic locale switched on and the preview content, serves it on http://localhost:3134, and restores lib/launch.js.
# Run from Git Bash:  bash scripts/rc-preview.sh   (takes a few minutes; stop the server afterwards or leave it for the tests)
cd "$(dirname "$0")/.."
T="$(cygpath -m "$TEMP")"
cp lib/launch.js "$TEMP/launch.bak"
sed -i "s#ar: '\?[a-z]*'\? }#ar: true }#" lib/launch.js
node scripts/make-preview-content.js "$T/rc-content" >/dev/null
PH_CONTENT_ROOT="$T/rc-content" PH_SHOW_SA=1 PH_PREVIEW_RICH=1 npm run build > "$TEMP/rc-build.log" 2>&1; echo "rc-build-exit=$?"
cp "$TEMP/launch.bak" lib/launch.js
(PH_CONTENT_ROOT="$T/rc-content" PH_SHOW_SA=1 PH_PREVIEW_RICH=1 npx next start -p 3134 > "$TEMP/rc-serve.log" 2>&1 &)
for i in $(seq 1 30); do curl -s -o /dev/null http://localhost:3134/sa/en && break; sleep 2; done
echo served
