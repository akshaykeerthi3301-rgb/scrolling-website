#!/bin/sh
# Rebuild the downloadable resume PDF from scripts/resume/resume.html (needs Google Chrome and a network connection for the font).
set -e
cd "$(dirname "$0")/../.."
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --no-pdf-header-footer \
  --virtual-time-budget=8000 --print-to-pdf=public/akshay-keerthi-resume.pdf "file://$PWD/scripts/resume/resume.html" >/dev/null 2>&1
pdfinfo public/akshay-keerthi-resume.pdf | grep -E "Pages|Page size"
