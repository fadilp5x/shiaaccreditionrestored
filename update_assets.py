import re

with open("app/page.tsx", "r") as f:
    content = f.read()

# find the assetList declaration
start_idx = content.find("const assetList = [")
end_idx = content.find("];", start_idx)

# extract all image URLs
urls = set(re.findall(r'https://[a-zA-Z0-9./?-]+\.(?:jpg|png|webp|svg|jpeg|gif)', content))
urls = sorted(list(urls))

new_list = "const assetList = [\n" + ",\n".join(f'  "{url}"' for url in urls) + "\n"

new_content = content[:start_idx] + new_list + content[end_idx:]

with open("app/page.tsx", "w") as f:
    f.write(new_content)
