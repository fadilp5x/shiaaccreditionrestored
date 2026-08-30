import re
with open("app/page.tsx", "r") as f:
    content = f.read()

urls = re.findall(r'https://([^/]+)/', content)
print(set(urls))
