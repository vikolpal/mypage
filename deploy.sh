#!/bin/sh
# Builds ./site with only the pages meant for the public.
#
# Everything else (writing, cycling-club, photographs) stays out of
# the build, and the public nav.js has no links to them either.
# When going live, upload the CONTENTS of ./site to the server.
#
# Usage:  ./deploy.sh

set -e
cd "$(dirname "$0")"

# Public sections of the site.
PUBLIC_SECTIONS="recipes tutoring book-club elsewhere"

rm -rf site
mkdir site

# Shared files.
cp index.html style.css nav.js site/
cp -R imgs site/

# Public sections.
for section in $PUBLIC_SECTIONS; do
    cp -R "$section" site/
done

# Remove private sections from the public navigation.
python3 - <<'EOF'
path = "site/nav.js"
private = ("writing/", "cycling-club/", "photographs/")

with open(path) as f:
    lines = f.readlines()

kept = [line for line in lines if not any(p in line for p in private)]
with open(path, "w") as f:
    f.writelines(kept)
EOF

echo "Built ./site with public pages only:"
ls site
