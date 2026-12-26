import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from zad_contributor_bot import inspect_files, render_comment


class FakeGitHub:
    def get_file(self, path, ref):
        return "def valid():\n    return True\n"


class ReviewerTests(unittest.TestCase):
    def test_protected_file_requires_human_review(self):
        files = [{"filename":"assets/quran/surah.json","status":"modified","additions":1,"deletions":0,"patch":"+content"}]
        result = inspect_files(files, FakeGitHub(), "abc")
        self.assertTrue(result["protected"])
        self.assertTrue(any(row[0] == "مراجعة بشرية" for row in result["findings"]))

    def test_secret_is_flagged_without_echoing_value(self):
        secret = "ghp_" + "A" * 30
        files = [{"filename":"config.py","status":"modified","additions":1,"deletions":0,"patch":"+" + secret}]
        result = inspect_files(files, FakeGitHub(), "abc")
        self.assertTrue(any(row[0] == "خطر أمني" for row in result["findings"]))
        self.assertNotIn(secret, str(result["findings"]))

    def test_python_is_compiled_but_not_executed(self):
        files = [{"filename":"safe.py","status":"modified","additions":1,"deletions":0,"patch":"+pass"}]
        result = inspect_files(files, FakeGitHub(), "abc")
        self.assertEqual(result["python_checked"], 1)
        self.assertFalse(result["findings"])

    def test_comment_is_detailed_and_not_approval(self):
        pr = {"number":12,"title":"Test","user":{"login":"contributor"}}
        result = {"findings":[],"protected":[],"python_checked":0,"additions":0,"deletions":0}
        comment = render_comment(pr, [], result)
        self.assertIn("قائمة المراجعة البشرية", comment)
        self.assertIn("ليس موافقة", comment)


if __name__ == "__main__":
    unittest.main()
