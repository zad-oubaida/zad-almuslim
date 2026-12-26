import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from zad_contributor_bot import protected, secret_hits, comment


class ReviewerTests(unittest.TestCase):
    def test_quran_file_is_protected(self):
        files = [{"filename": "quran/surah-al-fatiha.json", "patch": "+text"}]
        self.assertEqual(protected(files), ["quran/surah-al-fatiha.json"])

    def test_sw_file_is_protected(self):
        files = [{"filename": "sw.js", "patch": "+cache update"}]
        self.assertEqual(protected(files), ["sw.js"])

    def test_secret_pattern_flags_file_without_exposing_secret(self):
        secret = "ghp_" + "A" * 25
        files = [{"filename": "config.js", "patch": "+" + secret}]
        hits = secret_hits(files)
        self.assertEqual(hits, ["config.js"])
        self.assertNotIn(secret, str(hits))

    def test_report_is_arabic_and_requires_human_review(self):
        pr = {"number": 42, "title": "Test", "user": {"login": "contributor"}}
        files = [{"filename": "quran/surah.json", "status": "modified",
                  "additions": 1, "deletions": 0, "patch": "+text"}]
        report = comment(pr, files)
        self.assertIn("مراجعة بشرية", report)
        self.assertIn("لا يدمج البوت", report)
        self.assertIn("quran/surah.json", report)


if __name__ == "__main__":
    unittest.main()
