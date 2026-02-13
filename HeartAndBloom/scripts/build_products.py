import os
import random

# Configuration
TEMPLATE_FILE = 'product.html'
OUTPUT_DIR = '.'

# Product Data
PRODUCTS = [
    {"handle": "0-1", "title": "0–1 Years Development Kit", "age_label": "0–1 Years", "icon": "👶"},
    {"handle": "1-2", "title": "1–2 Years Development Kit", "age_label": "1–2 Years", "icon": "🧸"},
    {"handle": "2-3", "title": "2–3 Years Development Kit", "age_label": "2–3 Years", "icon": "🎨"},
    {"handle": "3-4", "title": "3–4 Years Development Kit", "age_label": "3–4 Years", "icon": "🧩"},
    {"handle": "4-5", "title": "4–5 Years Development Kit", "age_label": "4–5 Years", "icon": "🚀"},
    {"handle": "5-6", "title": "5–6 Years Development Kit", "age_label": "5–6 Years", "icon": "✏️"},
    {"handle": "6-7", "title": "6–7 Years Development Kit", "age_label": "6–7 Years", "icon": "🧠"},
    {"handle": "7-8", "title": "7–8 Years Development Kit", "age_label": "7–8 Years", "icon": "🌍"},
    {"handle": "8-9", "title": "8–9 Years Development Kit", "age_label": "8–9 Years", "icon": "🔬"},
    {"handle": "9-10", "title": "9–10 Years Development Kit", "age_label": "9–10 Years", "icon": "💡"},
]

def generate_pages():
    # Read Master Template
    with open(TEMPLATE_FILE, 'r', encoding='utf-8') as f:
        template = f.read()

    for prod in PRODUCTS:
        print(f"Generating {prod['handle']}...")
        
        # 1. Basic Replacement
        content = template.replace('2–3 Years Development Kit', prod['title'])
        content = content.replace('2–3 Years', prod['age_label'])
        
        # 2. Dynamic Cross-Sell (Pick 2 other random kits)
        others = [p for p in PRODUCTS if p['handle'] != prod['handle']]
        cross_sell_items = random.sample(others, 2)
        
        cross_sell_html = ""
        for item in cross_sell_items:
            cross_sell_html += f'''
            <a href="product-{item['handle']}.html" class="age-card">
              <div class="age-card-icon">{item['icon']}</div>
              <div class="age-card-label">{item['age_label']}</div>
            </a>
            '''
        
        # Inject Cross-Sell (Find the grid container)
        # We'll simple replace the existing hardcoded grid content
        # This relies on the template having a specific structure used in previous steps
        # Look for the grid div in the template
        import re
        content = re.sub(
            r'(<div class="age-grid" style="grid-template-columns: repeat\(4, 1fr\);">)(.*?)(</div>)', 
            f'\\1{cross_sell_html}\\3', 
            content, 
            flags=re.DOTALL
        )

        # Write Output
        filename = f"product-{prod['handle']}.html"
        with open(filename, 'w', encoding='utf-8') as f:
            f.write(content)

    print("Generation Complete.")

if __name__ == "__main__":
    generate_pages()
