import csv
import re
import string
from random import SystemRandom
from pathlib import Path


SOURCE = Path("team_members.csv")
TARGET = Path("public/Accepted_Teams.csv")
RNG = SystemRandom()


def obfuscate_word(word: str) -> str:
    length = len(word)
    if length == 0:
        return word

    token = ["x"] * length
    # Keep x-density close to previous style while adding random decoy chars.
    if length <= 3:
        injections = 1
    elif length <= 7:
        injections = 2
    else:
        injections = 3

    positions = set()
    while len(positions) < min(injections, length):
        positions.add(RNG.randrange(0, length))

    for pos in positions:
        token[pos] = RNG.choice(string.ascii_letters)

    return "".join(token)


def redact_text(value: str) -> str:
    # Keep separators/punctuation; preserve token lengths with mostly 'x'.
    return re.sub(r"[A-Za-z]+", lambda m: obfuscate_word(m.group(0)), value)


def main() -> None:
    with SOURCE.open("r", encoding="utf-8", newline="") as infile:
        reader = csv.DictReader(infile)
        rows = list(reader)
        headers = reader.fieldnames or ["Team Name", "Members"]

    redacted_rows = []
    for row in rows:
        redacted_rows.append(
            {
                "Team Name": redact_text(row.get("Team Name", "")),
                "Members": redact_text(row.get("Members", "")),
            }
        )

    with TARGET.open("w", encoding="utf-8", newline="") as outfile:
        writer = csv.DictWriter(outfile, fieldnames=headers)
        writer.writeheader()
        writer.writerows(redacted_rows)


if __name__ == "__main__":
    main()
