from base64 import b64encode
from hashlib import sha256
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import unittest

ROOT = Path(__file__).resolve().parents[1]


class HeadAudit(HTMLParser):
    def __init__(self):
        super().__init__()
        self.nodes, self.inline, self.handlers = [], [], []
        self.script = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.nodes.append((tag, attrs))
        self.handlers.extend(k for k in attrs if k.startswith("on"))
        if tag == "script" and "src" not in attrs:
            self.script = []

    def handle_data(self, data):
        if self.script is not None:
            self.script.append(data)

    def handle_endtag(self, tag):
        if tag == "script" and self.script is not None:
            self.inline.append("".join(self.script)); self.script = None


class BrowserPolicies(unittest.TestCase):
    def test_all_shipped_pages_declare_a_working_closed_script_policy_before_resources(self):
        for path in ROOT.rglob("*.html"):
            with self.subTest(page=str(path.relative_to(ROOT))):
                page = HeadAudit(); page.feed(path.read_text())
                policies = [(i,a["content"]) for i,(t,a) in enumerate(page.nodes) if t == "meta"
                            and a.get("http-equiv","").lower() == "content-security-policy"]
                self.assertEqual(len(policies), 1)
                index, policy = policies[0]
                self.assertFalse(any(t in ("script","link","style","img","audio","base") for t,_ in page.nodes[:index]))
                directives = dict((s.split()[0],set(s.split()[1:])) for s in policy.split(";") if s.strip())
                for key in ("default-src","base-uri","object-src","form-action"):
                    self.assertEqual(directives[key], {"'none'"})
                hashes = {"'sha256-" + b64encode(sha256(s.encode()).digest()).decode() + "'" for s in page.inline}
                self.assertEqual(directives["script-src"], {"'self'"} | hashes)
                self.assertFalse(page.handlers)
                self.assertTrue(any(t=="meta" and a.get("name")=="referrer" and a.get("content")=="no-referrer"
                                    for t,a in page.nodes))
                for t,a in page.nodes:
                    if t == "script" and "src" in a:
                        u = urlsplit(a["src"])
                        self.assertFalse(u.scheme or u.netloc)
                        self.assertTrue((path.parent/unquote(u.path)).is_file(), a["src"])

    def test_default_font_is_first_party_and_form_never_falls_back_to_get(self):
        page = HeadAudit(); page.feed((ROOT/"index.html").read_text())
        self.assertFalse(any(t=="link" and urlsplit(a.get("href","")).hostname for t,a in page.nodes))
        auth = next(a for t,a in page.nodes if t=="form" and a.get("id")=="stats-auth")
        self.assertEqual(auth.get("method"),"post")
        submit = next(a for t,a in page.nodes if a.get("id")=="stats-auth-submit")
        self.assertIn("disabled",submit)


if __name__ == "__main__":
    unittest.main()
