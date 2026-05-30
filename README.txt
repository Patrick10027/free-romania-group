FREE ROMANIA GROUP  —  Gruparea Romania Libera (1987-1989)
Rebuilt static website
============================================================

WHAT THIS IS
------------
A modern, responsive rebuild of freeromaniagroup.com. It is a plain
static website (HTML/CSS/JS) - no database, no PHP - so it can be
uploaded to almost any web host as-is.

The pages:
  index.html      Home
  history.html    The full history (English / German / Romanian / Hungarian)
  documents.html  Documents, IGFM papers, notices, principles, private letters
  timeline.html   Month-by-month timeline, 1987-1990
  photos.html     All photo galleries (with filters and a click-to-zoom viewer)
  samizdat.html   The Romania Libera newspaper issues + the almanac scans
  contact.html    Contact

HOW TO USE IT  (3 steps)
------------------------
1) GET THE ORIGINAL FILES
   Double-click  "Download originals.bat"
   It downloads all 568 original photos and PDFs from the live
   site into the correct folders here (web_menue\... and images\...).
   You only need to do this once, and you need an internet connection.

2) PREVIEW IT LOCALLY
   Double-click  "Start website.bat"
   It opens the site in your browser at http://localhost:8000.

3) PUBLISH IT
   Upload EVERYTHING in this folder (the .html files, the "assets",
   "web_menue" and "images" folders) to your web host, into the public
   web directory (often called public_html, www, or htdocs).
   index.html becomes your home page automatically.

NOTES
-----
- If you open index.html by double-clicking it (without the .bat), most
  things work, but some browsers restrict local files. The .bat or a real
  web host is more reliable.
- The contact e-mail is shown as an image (as on the original site). To
  change it, replace  web_menue\5 Contact\email capture.jpg  with your own,
  or edit contact.html.
- The Hungarian history text was truncated on the original server; the
  English, German and Romanian versions are complete.
- You do NOT need the files build.py / data.py to run the site - they are
  only the generator used to create the pages.

Design: dignified archival / editorial, with subtle Romanian tricolour
accents. Fully responsive (works on phones, tablets and desktops).

(c) All rights reserved - Gruparea Romania Libera din Budapesta
