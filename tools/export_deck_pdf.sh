#!/bin/sh
# usage: export_pdf.sh DECK.pptx LO_PROFILE_DIR  -> DECK.pdf next to it
# Converts via ODP so LibreOffice's Asian/Latin auto-spacing can be turned off
# (otherwise it inserts gaps like "Codex 로" and "하고 ,").
set -e
PPTX=$(cd "$(dirname "$1")" && pwd)/$(basename "$1"); PROFILE=$2
W=$(mktemp -d); cd "$W"
cp "$PPTX" deck.pptx
soffice -env:UserInstallation=file://$PROFILE --headless --convert-to odp deck.pptx >/dev/null 2>&1
mkdir x && cd x && unzip -q ../deck.odp
sed -i '' 's/text-autospace="ideograph-alpha"/text-autospace="none"/g' styles.xml content.xml
zip -q -X -0 ../fixed.odp mimetype && zip -q -X -r ../fixed.odp . -x mimetype && cd ..
soffice -env:UserInstallation=file://$PROFILE --headless --convert-to pdf fixed.odp >/dev/null 2>&1
cp fixed.pdf "${PPTX%.pptx}.pdf"; rm -rf "$W"
