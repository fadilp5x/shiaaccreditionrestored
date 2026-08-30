import re

with open("app/page.tsx", "r") as f:
    content = f.read()

start_idx = content.find("const assetList = [")
end_idx = content.find("];", start_idx)

# find all strings inside src="..." or img: "..." or url("...")
urls = set()
for match in re.finditer(r'(?:src=|img:\s*)["\'](https://[^"\']+)["\']', content):
    urls.add(match.group(1))

# exclude those that are already captured maybe? No, let's just use these.
urls = sorted(list(urls))

new_list = "const assetList = [\n" + ",\n".join(f'  "{url}"' for url in urls) + "\n"

new_content = content[:start_idx] + new_list + content[end_idx:]

with open("app/page.tsx", "w") as f:
    f.write(new_content)
