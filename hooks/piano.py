"""Hook MkDocs : regroupe les MP3 du piano dans site/audio/piano/samples.js.

En file:// (site ouvert par double-clic), le navigateur interdit à fetch() de lire les MP3,
mais il accepte de charger un script. audio.js n'utilise ce fichier que dans ce cas.
"""
import base64
import json
from pathlib import Path


def on_post_build(config, **kwargs):
    piano = Path(config["site_dir"]) / "audio" / "piano"
    data = {f.stem: base64.b64encode(f.read_bytes()).decode("ascii") for f in sorted(piano.glob("*.mp3"))}
    (piano / "samples.js").write_text("window.PIANO_MP3 = " + json.dumps(data) + ";\n", encoding="utf-8")
