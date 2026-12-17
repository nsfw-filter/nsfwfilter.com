"""Assemble the Hugging Face Space from the site and upload it.

The demo script, stylesheet, icons and v6 accuracy figures all come from the site,
so the two can't drift. Run with: uv run --with huggingface_hub python push.py [--dry-run DIR]
"""
import re, shutil, sys, tempfile, tomllib
from pathlib import Path

HERE = Path(__file__).resolve().parent
SITE = HERE.parent.parent
REPO = "nsfw-filter/explicit-image-classifier"
BENCH = tomllib.loads((SITE / "data/benchmark.toml").read_text())

def icon(m: re.Match) -> str:
    kind, name, size = m.groups()
    folder = {"icon": "lucide", "brand": "brands"}[kind]
    inner = (SITE / "assets" / folder / f"{name}.svg").read_text().strip()
    paint = ('fill="currentColor"' if kind == "brand" else
             'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"')
    return f'<svg class="i" width="{size}" height="{size}" viewBox="0 0 24 24" {paint} aria-hidden="true">{inner}</svg>'

def compare_rows() -> str:
    # v6_rules lists each model's size in the same order as v6_compare.
    rows = []
    for m, r in zip(BENCH["v6_compare"], BENCH["v6_rules"], strict=True):
        link = re.fullmatch(r"\[(.+?)\]\((.+?)\)(.*)", m["name"])
        if link:
            name, cell, row = link[1], f'<a href="{link[2]}" target="_blank" rel="noopener">{link[1]}</a>{link[3]}', "<tr>"
        else:
            name, cell, row = m["name"], m["name"], '<tr class="ours">'
        assert r["name"].startswith(name), (r["name"], name)
        # Columns kept: explicit photos all, safe web random, people, explicit drawings, general Danbooru.
        cells = "".join(f"<td>{v}%</td>" if v[0].isdigit() else f"<td>{v}</td>" for v in (m["row"][i] for i in (0, 3, 4, 5, 6)))
        rows.append(f'{row}<td>{cell}</td><td>{r["size"]}</td>{cells}</tr>')
    return "\n".join(rows)

def v6(m: re.Match) -> str:
    return compare_rows() if m[1] == "compare_rows" else BENCH["v6"][m[1]]

def page() -> str:
    html = (HERE / "index.html").read_text()
    html = re.sub(r"<!-- push\.py.*?-->\n", "", html)
    html = re.sub(r"\{\{(icon|brand):([\w-]+):(\d+)\}\}", icon, html)
    return re.sub(r"\{\{v6:(\w+)\}\}", v6, html)

def assemble(out: Path) -> None:
    out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(page())
    (out / "style.css").write_text((SITE / "assets/css/site.css").read_text() + "\n" + (HERE / "base.css").read_text())
    shutil.copy(HERE / "README.md", out)
    shutil.copy(SITE / "assets/js/demo.js", out)
    shutil.copy(SITE / "static/favicon.svg", out)
    shutil.copytree(HERE / "samples", out / "samples", dirs_exist_ok=True)
    for f in (SITE / "static/demo").iterdir():
        shutil.copy(f, out / f.name)

if __name__ == "__main__":
    if sys.argv[1:2] == ["--dry-run"]:
        assemble(Path(sys.argv[2]))
        sys.exit()
    if BENCH.get("status") == "PENDING AUDIT":
        sys.exit("data/benchmark.toml is PENDING AUDIT. Update its status once the figures are confirmed.")
    from huggingface_hub import HfApi
    api = HfApi()
    api.create_repo(REPO, repo_type="space", space_sdk="static", exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        assemble(Path(tmp))
        commit = api.upload_folder(repo_id=REPO, repo_type="space", folder_path=tmp,
                          commit_message="Update the demo from nsfwfilter.com", delete_patterns=["*"])
    print(commit.commit_url)
