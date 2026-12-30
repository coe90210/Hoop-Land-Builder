"""Builds index.html, a single file that works offline. Run: python src/build.py"""
import base64
from pathlib import Path

SRC = Path(__file__).resolve().parent
ROOT = SRC.parent
read = lambda name: (SRC / name).read_text(encoding="utf-8")
data = lambda name, kind: f"data:{kind};base64," + base64.b64encode((SRC / name).read_bytes()).decode()

css = read("style.css").replace("{{FONT}}", data("source-sans-3.woff2", "font/woff2")).replace("{{BACKGROUND}}", data("background.jpg", "image/jpeg"))
ICON = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' shape-rendering='crispEdges'%3E%3Cpath fill='%23e57028' "
        "d='M4 0h4v1h2v1h1v2h1v4h-1v2h-1v1H8v1H4v-1H2v-1H1V8H0V4h1V2h1V1h2z'/%3E%3Cpath fill='%2346211f' d='M5.5 0h1v12h-1zM0 5.5h12v1H0z'/%3E%3C/svg%3E")

html = f"""<!DOCTYPE html>
<!-- Hoop Land Builder. Copyright (c) 2026 coe90210. All rights reserved.
     Watermark: coe90210 x claudeopus5.6
     Copying, re-uploading or reusing this file is not allowed without permission.
     Includes Source Sans 3 (SIL Open Font License 1.1) and icons from Lucide (ISC License).
     Full license texts: LICENSE and src/THIRD_PARTY_LICENSES.md in the repository. -->
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="{ICON}"><meta name="author" content="coe90210"><meta name="watermark" content="coe90210 x claudeopus5.6"><title>Hoop Land Builder</title><style>{css}</style></head>
<body><div id="root" style="display:contents"></div><div id="mod"></div><button id="mode" data-a="mode"></button><div id="toast" role="status"></div><input type="file" id="file" accept=".txt,.json" multiple hidden>
<script>const TPL={read("template.json").replace("</", "<" + chr(92) + "/")};
{read("core.js")}
{read("ui.js")}
{read("players.js")}</script></body></html>
"""
(ROOT / "index.html").write_text(html, encoding="utf-8", newline="\n")
print(f"Wrote index.html ({len(html) // 1024} KB)")
