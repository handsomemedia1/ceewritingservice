import json
import os
import re
import markdown

PUBLISHING_ORDER = [
    "how-to-choose-the-right-statistical-test",
    "how-to-interpret-p-values",
    "pearson-vs-spearman-correlation",
    "independent-samples-t-test-welch",
    "chi-square-test-of-independence",
    "linear-regression-for-beginners",
]

def parse_frontmatter(md_text):
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", md_text, flags=re.S)
    fm_raw, body = m.group(1), m.group(2)
    fm = {}
    tags = []
    in_tags = False
    for line in fm_raw.splitlines():
        if line.startswith("tags:"):
            in_tags = True
            continue
        if in_tags and line.startswith("  - "):
            tags.append(line[4:].strip())
            continue
        else:
            in_tags = False
        if ":" in line and not line.startswith(" "):
            k, v = line.split(":", 1)
            fm[k.strip()] = v.strip().strip('"')
    fm["tags"] = tags
    return fm, body.strip()

def build_tags(fm_tags):
    # Ensure 'Data Analysis' is first so displayTopic() maps to 'Data Analysis',
    # and include Python / SPSS so /research/data-analysis?software=... matches cleanly.
    ordered = ["Data Analysis"]
    for t in ["Python", "SPSS"] + fm_tags:
        if t not in ordered:
            ordered.append(t)
    return ordered

seed_items = []
for idx, slug in enumerate(PUBLISHING_ORDER, 1):
    md_path = os.path.join("posts", slug, "post.md")
    raw = open(md_path, encoding="utf-8").read()
    fm, body = parse_frontmatter(raw)

    # Remove leading H1 (ArticleHeader renders post.title) and standalone featured <img> (page renders coverImage)
    body = re.sub(r"^#\s+.*?\n+", "", body, count=1)
    body = re.sub(rf'<img\s+src="{re.escape(fm["featured_image"])}"[^>]*/?>\s*', "", body, count=1)

    # Ensure blank lines around <figure> blocks so python-markdown leaves them intact as block HTML
    body = re.sub(r"(?<!\n\n)(<figure>)", r"\n\n\1", body)
    body = re.sub(r"(</figure>)(?!\n\n)", r"\1\n\n", body)

    # Convert Markdown -> HTML
    html = markdown.markdown(
        body,
        extensions=["tables", "fenced_code", "sane_lists"],
        output_format="html",
    )

    # Ensure external links in Markdown also carry target="_blank" rel="noopener"
    html = re.sub(
        r'<a href="(https?://(?!ceewriting\.com)[^"]+)">',
        r'<a href="\1" target="_blank" rel="noopener">',
        html,
    )

    seed_items.append({
        "order": idx,
        "slug": fm["slug"],
        "title": fm["title"],
        "meta_title": fm["seo_title"],
        "meta_description": fm["meta_description"],
        "focus_keyword": fm["primary_keyword"],
        "featured_image": fm["featured_image"],
        "tags": build_tags(fm["tags"]),
        "author": fm["author"],
        "reviewer": fm["reviewer"],
        "published_date": fm["date"],
        "content": html,
    })

out_path = "cluster2_statistical_tests_seed.json"
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(seed_items, f, indent=2, ensure_ascii=False)
print(f"Wrote {len(seed_items)} articles to {out_path}")

def sq(s):
    return "'" + s.replace("'", "''") + "'"

sql_lines = [
    "-- Seed Cluster 2: Statistical Tests Explained (6 Articles)",
    "-- Author: Elijah Adeyeye Adegboyega (25b1768e-eae0-451c-aa76-b62f0dedb70a)",
    "-- Reviewed by: Ogunwale Mercy | Date: 2026-12-05",
    "BEGIN;",
]
for item in seed_items:
    tags_sql = "ARRAY[" + ", ".join(sq(t) for t in item["tags"]) + "]::text[]"
    sql_lines.append(
        f"""INSERT INTO public.blog_posts (
  author_id, title, slug, content, status, featured_image, meta_title, meta_description, focus_keyword, tags, seo_score, created_at, published_at, reads
) VALUES (
  '25b1768e-eae0-451c-aa76-b62f0dedb70a',
  {sq(item['title'])},
  {sq(item['slug'])},
  {sq(item['content'])},
  'published',
  {sq(item['featured_image'])},
  {sq(item['meta_title'])},
  {sq(item['meta_description'])},
  {sq(item['focus_keyword'])},
  {tags_sql},
  'green',
  '2026-12-05T00:00:00.000Z',
  '2026-12-05T00:00:00.000Z',
  0
)
ON CONFLICT (slug) DO UPDATE SET
  author_id = EXCLUDED.author_id,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  status = 'published',
  featured_image = EXCLUDED.featured_image,
  meta_title = EXCLUDED.meta_title,
  meta_description = EXCLUDED.meta_description,
  focus_keyword = EXCLUDED.focus_keyword,
  tags = EXCLUDED.tags,
  seo_score = 'green',
  published_at = COALESCE(public.blog_posts.published_at, EXCLUDED.published_at);
"""
    )
sql_lines.append("COMMIT;")
os.makedirs("scripts", exist_ok=True)
sql_path = os.path.join("scripts", "seed_cluster2_statistical_tests.sql")
with open(sql_path, "w", encoding="utf-8") as f:
    f.write("\n".join(sql_lines))
print(f"Wrote {sql_path}")
