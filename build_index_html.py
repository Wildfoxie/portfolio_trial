import os

workspace_dir = "/Users/wildfox/Downloads/anishka-gupta-portfolio (1)"
script_js_path = os.path.join(workspace_dir, "script.js")
index_css_path = os.path.join(workspace_dir, "src", "index.css")
index_html_out = os.path.join(workspace_dir, "index_single.html")

# Read generated script.js
with open(script_js_path, "r", encoding="utf-8") as f:
    js_content = f.read()

# Read index.css
with open(index_css_path, "r", encoding="utf-8") as f:
    css_content = f.read()

# Remove the @import "tailwindcss"; since we load Tailwind via CDN
# and remove the @theme block since we configure it in Tailwind config script
css_lines = css_content.split("\n")
clean_css_lines = []
skip = False
for line in css_lines:
    if line.strip().startswith('@import "tailwindcss";'):
        continue
    if line.strip().startswith('@theme {'):
        skip = True
        continue
    if skip:
        if line.strip() == '}':
            skip = False
        continue
    clean_css_lines.append(line)

clean_css = "\n".join(clean_css_lines)

html_template = f"""<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Anishka Gupta | Design Portfolio</title>
    
    <!-- Tailwind Play CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    
    <!-- React and ReactDOM -->
    <script src="https://unpkg.com/react@18/umd/react.production.min.js" crossorigin></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js" crossorigin></script>
    
    <!-- Lucide Icons -->
    <script src="https://unpkg.com/lucide-react@latest/dist/umd/lucide-react.js"></script>
    
    <!-- Framer Motion -->
    <script src="https://unpkg.com/framer-motion@11.1.7/dist/framer-motion.js"></script>
    
    <!-- Babel Standalone compiler -->
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    
    <!-- Tailwind Play Config -->
    <script>
      tailwind.config = {{
        theme: {{
          extend: {{
            fontFamily: {{
              serif: ['"Instrument Serif"', 'serif'],
              sans: ['"Plus Jakarta Sans"', 'sans-serif'],
              mono: ['"JetBrains Mono"', 'monospace'],
            }},
            animation: {{
              'spin-slow': 'spin-slow 15s linear infinite',
            }},
          }}
        }}
      }}
    </script>
    
    <!-- Custom Style Sheet -->
    <style>
{clean_css}
    </style>
</head>
<body>
    <div id="root"></div>
    
    <!-- Self-contained React / TSX Code Bundle -->
    <script type="text/babel" data-presets="react,typescript">
{js_content}
    </script>
</body>
</html>
"""

with open(index_html_out, "w", encoding="utf-8") as f:
    f.write(html_template)

print(f"Successfully generated single-file self-contained index_single.html at: {index_html_out}")
