"""Validate the prerendered marketing HTML after npm run build. No network needed."""
from collections import Counter, defaultdict
from html.parser import HTMLParser
import json
from pathlib import Path
import sys
from urllib.parse import urljoin, urlsplit
import xml.etree.ElementTree as ET

BASE = "https://www.mealeaseai.com"
BUILD = Path(".next/server/app")


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.fields = defaultdict(list)
        self.ids, self.links, self.schemas = [], [], []
        self.capture = None
        self.feed(path.read_text())
        self.close()

    def handle_starttag(self, tag, pairs):
        attrs = dict(pairs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if tag == "a" and "href" in attrs:
            self.links.append(attrs["href"])
        if tag == "link" and attrs.get("rel") == "canonical":
            self.fields["canonical"].append(attrs["href"])
        if tag == "meta":
            name = attrs.get("name") or attrs.get("property")
            self.fields[name].append(attrs.get("content", ""))
        if tag in ("title", "h1") or (tag == "script" and attrs.get("type") == "application/ld+json"):
            self.capture = tag
            self.parts = []

    def handle_data(self, data):
        if self.capture:
            self.parts.append(data)

    def handle_endtag(self, tag):
        if tag == self.capture:
            raw = "".join(self.parts).strip()
            if tag == "script":
                data = json.loads(raw)
                self.schemas.extend(data.get("@graph", [data]))
            else:
                self.fields[tag].append(raw)
            self.capture = None


def validate():
    sitemap = ET.parse(BUILD / "sitemap.xml.body")
    urls = [node.text for node in sitemap.findall("{*}url/{*}loc")]
    errors, checked = [], {}
    schemas = Counter()
    seen = {"description": {}, "title": {}}
    if len(urls) != len(set(urls)) or len(urls) < 189:
        errors.append("Sitemap contains duplicates or lost production routes")
    baseline = Path("tests/fixtures/marketing-paths.txt")
    for path in baseline.read_text().splitlines():
        if BASE + path not in urls:
            errors.append(f"{path} lost production canonical")
    markers = (b"QA sample A", b"QA sample B", b"TEST FIXTURE ONLY", b"DESIGN TEST ONLY")
    for folder in (BUILD, Path(".next/static")):
        for file in folder.rglob("*"):
            if file.suffix in (".js", ".html", ".rsc", ".json", ".body") and file.is_file():
                data = file.read_bytes()
                if any(marker in data for marker in markers):
                    errors.append(f"{file} contains a test review")
    for url in urls:
        path = urlsplit(url).path
        file = BUILD / ((path.strip("/") or "index") + ".html")
        if not file.is_file():
            errors.append(f"{path} missing {file}")
            continue
        page = Page(file)
        checked[path] = page
        for key in ("h1", "title", "description", "og:title", "og:description", "og:url", "og:image", "twitter:card", "twitter:image", "canonical"):
            values = page.fields[key]
            if len(values) != 1 or not values[0]:
                errors.append(f"{path} invalid {key} {values}")
            elif key in seen:
                other = seen[key].setdefault(values[0], path)
                if other != path:
                    errors.append(f"{path} duplicate {key} with {other}")
            elif key in ("og:url", "canonical") and values != [BASE + path] and not (path == "/" and values == [BASE]):
                errors.append(f"{path} wrong {key} {values}")
        if url != BASE + path or any(token in value.lower() for value in page.fields["robots"] for token in ("noindex", "nofollow")):
            errors.append(f"{path} wrong host or indexing directive")
        if not page.fields["google-site-verification"]:
            errors.append(f"{path} missing Google verification")
        for key in ("og:image", "twitter:image"):
            if any(not value.startswith(BASE + "/") for value in page.fields[key]):
                errors.append(f"{path} noncanonical {key}")
        if any("https://mealeaseai.com" in value for value in [json.dumps(page.schemas), *page.links]):
            errors.append(f"{path} contains an apex URL")
        if len(page.ids) != len(set(page.ids)):
            errors.append(f"{path} duplicate HTML ids")
        kinds = [obj["@type"] for obj in page.schemas]
        schemas.update(kinds)
        if "Organization" not in kinds:
            errors.append(f"{path} missing organization")
        if "aggregateRating" in json.dumps(page.schemas):
            errors.append(f"{path} unexpected rating data")
        if path.startswith("/blog/") and "/category/" not in path:
            if not ({"BlogPosting", "Recipe"} & set(kinds)):
                errors.append(f"{path} missing editorial schema")
        for obj in page.schemas:
            if obj["@type"] == "Recipe" and not all(obj.get(key) for key in ("name", "image", "recipeIngredient", "recipeInstructions")):
                errors.append(f"{path} incomplete recipe")
            if obj["@type"] == "BreadcrumbList" and obj["itemListElement"][-1]["item"] != url:
                errors.append(f"{path} incorrect last breadcrumb")
    links = 0
    for path, page in checked.items():
        for href in page.links:
            target = urlsplit(urljoin(BASE + path, href))
            if target.hostname != "www.mealeaseai.com":
                continue
            links += 1
            if target.path not in checked:
                if not (Path("public") / target.path.lstrip("/")).is_file():
                    errors.append(f"{path} unknown internal link {href}")
            elif target.fragment and target.fragment not in checked[target.path].ids:
                errors.append(f"{path} unknown anchor {href}")
    reachable = {"/"}
    pending = ["/"]
    while pending:
        path = pending.pop()
        if path not in checked:
            continue
        for href in checked[path].links:
            target = urlsplit(urljoin(BASE + path, href))
            if target.hostname == "www.mealeaseai.com" and target.path in checked and target.path not in reachable:
                pending.append(target.path)
                reachable.add(target.path)
    for path in sorted(set(checked) - reachable):
        errors.append(f"{path} unreachable from homepage")
    result = {"pages": len(checked), "links": links, "schemas": schemas, "errors": errors}
    print(json.dumps(result, indent=2))
    return bool(errors)


if __name__ == "__main__":
    sys.exit(validate())
