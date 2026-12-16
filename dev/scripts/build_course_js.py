import json
from pathlib import Path

root = Path(r"d:\lisan-ul-quran")
src = root / "dev" / "archive" / "lessons.json"
dst = root / "app" / "data" / "course.js"

data = json.loads(src.read_text(encoding="utf-8"))

for lesson in data["lessons"]:
    if lesson["number"] == 10:
        lesson["topic"] = "Mu'arraf bil-Laam (ال) aur Huroof-e-Qamari/Shamsi"
        lesson["summaryRomanUrdu"] = (
            "Alif-Laam (ال) se ma'arfa banana, Qamari ('Haq ka khauf ajab gham hai') "
            "aur Shamsi huroof ki pehchan."
        )
        lesson["titleNote"] = (
            "YouTube playlist labels this 'Recitation of the Quran', "
            "but the lecture teaches Mu'arraf bil-Laam & Qamari/Shamsi letters."
        )

output = (
    "// Auto-generated course catalog (works offline via file:// and online via https://)\n"
    "window.COURSE_DATA = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n"
    "window.MODULE_CONTENT = window.MODULE_CONTENT || {};\n"
)
dst.write_text(output, encoding="utf-8")
print(f"Wrote {dst} with {len(data['lessons'])} lessons and {len(data['modules'])} modules.")
