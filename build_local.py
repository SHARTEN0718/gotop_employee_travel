import os, re

html_path = 'index.html'
with open(html_path, 'r', encoding='utf-8') as f:
    html_content = f.read()

def replace_script(match):
    tag = match.group(0)
    src = match.group(1)
    if src.startswith('http'):
        return tag
    
    file_path = os.path.join(os.path.dirname(html_path), src)
    if os.path.exists(file_path):
        with open(file_path, 'r', encoding='utf-8') as sf:
            content = sf.read()
        
        # If it's data.js, keep it as regular script
        if src.endswith('.js'):
            return f'<script>\n{content}\n</script>'
        # If it's jsx, make it babel script
        else:
            return f'<script type="text/babel">\n{content}\n</script>'
    return tag

# Match <script ... src="..."></script>
new_html = re.sub(r'<script[^>]*src="([^"]+)"[^>]*></script>', replace_script, html_content)

with open('index_local.html', 'w', encoding='utf-8') as f:
    f.write(new_html)
print('Created index_local.html')
