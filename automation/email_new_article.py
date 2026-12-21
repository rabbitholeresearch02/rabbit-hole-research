"""Send a Buttondown email for each article file added in this push.

Rules:
- Only files newly ADDED under src/content/exhibits/ count. Edits and renames do not.
- Only articles with status: published count.
- Waits until the article page is live before sending, so the link works.
- At most 3 emails per push, as a safety limit.
Set DRY_RUN=1 to print the email instead of sending it.
"""
import json, os, re, subprocess, sys, time, urllib.request, urllib.error

API = "https://api.buttondown.com/v1/emails"
SITE = os.environ.get("SITE_URL", "").rstrip("/")
KEY = os.environ.get("BUTTONDOWN_API_KEY", "")
DRY = os.environ.get("DRY_RUN") == "1"
MAX_EMAILS = 3


def added_files():
    if os.environ.get("FILES"):  # for local testing
        return os.environ["FILES"].split(",")
    before, after = os.environ.get("BEFORE", ""), os.environ.get("AFTER", "HEAD")
    if not before or set(before) == {"0"}:
        print("First push on this branch: nothing to compare, no email sent.")
        return []
    out = subprocess.run(
        ["git", "diff", "--name-only", "--diff-filter=A", "-M", before, after, "--", "src/content/exhibits/"],
        capture_output=True, text=True, check=True).stdout
    return [f for f in out.splitlines() if f.endswith(".md")]


def field(front, name):
    m = re.search(rf'^{name}:\s*(.*)$', front, re.M)
    if not m:
        return ""
    v = m.group(1).strip()
    if len(v) >= 2 and v[0] == v[-1] and v[0] in "\"'":
        v = v[1:-1].replace('\\"', '"')
    return v


def summary(front):
    m = re.search(r'^summary:\s*\n((?:\s+-\s.*\n)+)', front, re.M)
    if not m:
        return []
    items = []
    for line in m.group(1).splitlines():
        v = re.sub(r'^\s+-\s', '', line).strip()
        if len(v) >= 2 and v[0] == v[-1] and v[0] in "\"'":
            v = v[1:-1]
        items.append(v)
    return items


def slug(path):
    name = os.path.basename(path)[:-3].lower()
    name = re.sub(r"[^a-z0-9\s-]", "", name)
    return re.sub(r"\s+", "-", name)


def wait_until_live(url, minutes=15):
    for _ in range(minutes * 2):
        try:
            with urllib.request.urlopen(url, timeout=20) as r:
                if r.status == 200:
                    return True
        except Exception:
            pass
        time.sleep(30)
    return False


def send(subject, body):
    data = json.dumps({"subject": subject, "body": body, "status": "about_to_send"}).encode()
    req = urllib.request.Request(API, data=data, method="POST", headers={
        "Authorization": f"Token {KEY}",
        "Content-Type": "application/json",
        "X-API-Version": "2026-04-01",
        "X-Buttondown-Live-Dangerously": "true",
    })
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            print("Sent:", subject, r.status)
    except urllib.error.HTTPError as e:
        print("Buttondown refused the email:", e.code, e.read().decode()[:500])
        sys.exit(1)


def main():
    files = added_files()
    if not files:
        print("No new articles in this push. No email sent.")
        return
    if not DRY and not KEY:
        print("BUTTONDOWN_API_KEY secret is missing.")
        sys.exit(1)
    sent = 0
    for path in files:
        text = open(path, encoding="utf-8").read()
        m = re.match(r'^---\s*\n(.*?)\n---', text, re.S)
        if not m:
            continue
        front = m.group(1)
        if field(front, "status") not in ("", "published"):
            print("Skipped (not published):", path)
            continue
        if sent >= MAX_EMAILS:
            print("Safety limit reached; not emailing:", path)
            continue
        title, dek = field(front, "title"), field(front, "dek")
        url = f"{SITE}/exhibits/{slug(path)}/"
        points = summary(front)
        body = f"{dek}\n\n"
        if points:
            body += "**In short:**\n\n" + "\n".join(f"- {p}" for p in points) + "\n\n"
        body += f"[Read the full article]({url})\n"
        subject = f"New on Rabbit Hole Research: {title}"
        if DRY:
            print("SUBJECT:", subject, "\n", body)
            sent += 1
            continue
        if not wait_until_live(url):
            print("Article page did not go live in time; no email sent:", url)
            sys.exit(1)
        send(subject, body)
        sent += 1


if __name__ == "__main__":
    main()
