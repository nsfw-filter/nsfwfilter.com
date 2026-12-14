"""Assemble the Hugging Face Space from the site's demo and upload it.

The Space reuses assets/js/demo.js and the demo CSS from the site so the two
can't drift. Run with: uv run --with huggingface_hub python push.py [--dry-run DIR]
"""
import re, shutil, sys, tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
SITE = HERE.parent.parent
REPO = "pottekkat/explicit-image-classifier"

def assemble(out: Path) -> None:
    out.mkdir(parents=True, exist_ok=True)
    for name in ("index.html", "README.md"):
        shutil.copy(HERE / name, out / name)
    css = (SITE / "assets/css/site.css").read_text()
    demo_css = css[css.index("/* Demo */"):]
    (out / "style.css").write_text((HERE / "base.css").read_text() + "\n" + demo_css)
    shutil.copy(SITE / "assets/js/demo.js", out / "demo.js")
    for f in (SITE / "static/demo").iterdir():
        shutil.copy(f, out / f.name)

if __name__ == "__main__":
    if sys.argv[1:2] == ["--dry-run"]:
        assemble(Path(sys.argv[2]))
        sys.exit()
    from huggingface_hub import HfApi
    api = HfApi()
    api.create_repo(REPO, repo_type="space", space_sdk="static", exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        assemble(Path(tmp))
        api.upload_folder(repo_id=REPO, repo_type="space", folder_path=tmp,
                          commit_message="Update the demo from nsfwfilter.com", delete_patterns=["*"])
    print(f"https://huggingface.co/spaces/{REPO}")
