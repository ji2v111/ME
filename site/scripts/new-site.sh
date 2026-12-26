#!/usr/bin/env bash
# موقع فرعي جديد: scripts/new-site.sh example  ->  example.ismailorabi.pages.dev
set -euo pipefail
name="${1:-}"
[[ "$name" =~ ^[a-z0-9]([a-z0-9-]{0,26}[a-z0-9])?$ && "$name" != main ]] || { echo "الاسم: حروف إنجليزية صغيرة وأرقام وشرطات، حتى 28 حرفًا" >&2; exit 1; }
root="$(git rev-parse --show-toplevel)"; dest="$root/../ismailorabi-$name"
git -C "$root" show-ref --quiet "refs/heads/$name" && { echo "الفرع $name موجود" >&2; exit 1; }
[[ ! -e "$dest" ]] || { echo "المجلد $dest موجود" >&2; exit 1; }
git -C "$root" worktree add -q --orphan -b "$name" "$dest"
cp -r "$root/starter/." "$dest/"
sed -i.bak "s/__NAME__/$name/g" "$dest/site/index.html" && rm "$dest/site/index.html.bak"
echo "dist/" > "$dest/.gitignore"
git -C "$dest" add -A && git -C "$dest" commit -qm "Start $name"
echo "جاهز في: $dest"
echo "للنشر: git -C '$dest' push -u origin $name"
