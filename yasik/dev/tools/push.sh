set -e
cd /home/claude/game; git fetch -q; git merge -q --ff-only origin/main || true
mkdir -p yasik/v; rm -rf yasik/s; cp -r ../foodstreet/dist/* yasik/; cp -r ../foodstreet/src ../foodstreet/test yasik/dev/; cp ../foodstreet/tools/*.py ../foodstreet/tools/*.sh yasik/dev/tools/
git add -A yasik; git -c user.name=yujongho0714 -c user.email=yujongho0714@users.noreply.github.com commit -qm "$1"; git push -q origin main; git log -1 --format=%h
