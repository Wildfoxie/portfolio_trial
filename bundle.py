import os
import re

# Directory of the project
workspace_dir = "/Users/wildfox/Downloads/anishka-gupta-portfolio (1)"
src_dir = os.path.join(workspace_dir, "src")

# Files to combine in correct dependency order
files_in_order = [
    os.path.join(src_dir, "types.ts"),
    os.path.join(src_dir, "data.ts"),
    os.path.join(src_dir, "components", "InteractiveMockups.tsx"),
    os.path.join(src_dir, "components", "Cursor.tsx"),
    os.path.join(src_dir, "components", "BgDoodles.tsx"),
    os.path.join(src_dir, "components", "WordDoodle.tsx"),
    os.path.join(src_dir, "components", "Navbar.tsx"),
    os.path.join(src_dir, "components", "HomeView.tsx"),
    os.path.join(src_dir, "components", "WorkView.tsx"),
    os.path.join(src_dir, "components", "AboutView.tsx"),
    os.path.join(src_dir, "components", "ContactView.tsx"),
    os.path.join(src_dir, "components", "CaseStudyView.tsx"),
    os.path.join(src_dir, "App.tsx"),
    os.path.join(src_dir, "main.tsx"),
]

# Read css file
css_path = os.path.join(src_dir, "index.css")
with open(css_path, "r", encoding="utf-8") as f:
    css_content = f.read()

# Build merged script
merged_js = []

# Headers for global React extractors
react_globals = """
// Extract standard hooks and globals from CDN loaded libraries
const { useState, useEffect, useRef, useMemo, useCallback, createContext, useContext } = React;
const { createRoot } = ReactDOM;
const StrictMode = React.StrictMode;

const { 
  Sun, Moon, ArrowUpRight, Camera, BookOpen, Globe, Quote, HelpCircle, Mail, CheckCircle, Send, 
  AlertTriangle, Compass, Sparkles, MoveRight, Ship, Shuffle, LayoutGrid, Sliders, Phone, User, 
  ShieldAlert, Wifi, Play, RotateCcw, Map, Server, Layers, Activity, Heart, Trash2, Check, 
  Volume2, Search, PlusCircle, Disc, ArrowLeft, ChevronLeft, ChevronRight, MessageSquare, 
  Layout, Eye, Users, ExternalLink, Leaf
} = LucideReact;

// Framer motion globals
const { motion, AnimatePresence } = Motion;
"""

merged_js.append(react_globals)

for filepath in files_in_order:
    print(f"Processing: {filepath}")
    filename = os.path.basename(filepath)
    merged_js.append(f"\n// ==========================================\n// FILE: {filename}\n// ==========================================\n")
    
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()
    
    # Process content:
    # 1. Remove imports
    # Match lines like: import ... from '...'; or import '...';
    content_lines = content.split("\n")
    processed_lines = []
    
    in_import_block = False
    for line in content_lines:
        trimmed = line.strip()
        
        # Check if line is part of a multi-line import
        if trimmed.startswith("import ") and not trimmed.endswith(";"):
            in_import_block = True
            continue
        if in_import_block:
            if trimmed.endswith(";"):
                in_import_block = False
            continue
        
        if trimmed.startswith("import ") or (trimmed.startswith("import") and trimmed.endswith(';')):
            continue
            
        processed_lines.append(line)
        
    content = "\n".join(processed_lines)
    
    # 2. Convert exports to local declarations
    # export default function ... -> function ...
    # export default class ... -> class ...
    # export default ... -> ...
    # export const ... -> const ...
    # export function ... -> function ...
    # export interface ... -> interface ...
    content = re.sub(r'export\s+default\s+function\s+', 'function ', content)
    content = re.sub(r'export\s+default\s+class\s+', 'class ', content)
    content = re.sub(r'export\s+function\s+', 'function ', content)
    content = re.sub(r'export\s+const\s+', 'const ', content)
    content = re.sub(r'export\s+interface\s+', 'interface ', content)
    content = re.sub(r'export\s+type\s+', 'type ', content)
    content = re.sub(r'export\s+default\s+App\b', '', content)
    content = re.sub(r'export\s+default\s+Navbar\b', '', content)
    content = re.sub(r'export\s+default\s+Cursor\b', '', content)
    content = re.sub(r'export\s+default\s+BgDoodles\b', '', content)
    content = re.sub(r'export\s+default\s+WordDoodle\b', '', content)
    content = re.sub(r'export\s+default\s+AboutView\b', '', content)
    content = re.sub(r'export\s+default\s+ContactView\b', '', content)
    content = re.sub(r'export\s+default\s+WorkView\b', '', content)
    content = re.sub(r'export\s+default\s+HomeView\b', '', content)
    content = re.sub(r'export\s+default\s+CaseStudyView\b', '', content)
    
    # 3. Clean up generic main.tsx things like: createRoot(document.getElementById('root')!).render(...)
    # Since main.tsx renders <App />, we can keep it at the end!
    
    merged_js.append(content)

full_script = "\n".join(merged_js)

# Write to script.js
script_out_path = os.path.join(workspace_dir, "script.js")
with open(script_out_path, "w", encoding="utf-8") as f:
    f.write(full_script)

print(f"Successfully generated script.js at: {script_out_path}")
