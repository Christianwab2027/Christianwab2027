import json
import subprocess
import sys
import unittest
from pathlib import Path

from backlinks import index


class Links(unittest.TestCase):
    def test_cycle_and_self(self):
        self.assertEqual(index({"a": ["b", "a"], "b": ["a"]})["incoming"],
                         {"a": ["b"], "b": ["a"]})

    def test_duplicates_and_isolates(self):
        self.assertEqual(index({"a": [], "b": ["a", "a"], "c": []})["incoming"],
                         {"a": ["b"], "b": [], "c": []})

    def test_missing_then_added(self):
        data = {"z": ["q"], "a": ["q"]}
        self.assertEqual(index(data)["missing"], {"q": ["a", "z"]})
        data["q"] = []
        self.assertEqual(index(data)["incoming"]["q"], ["a", "z"])
        self.assertFalse(index(data)["missing"])

    def test_bad_input(self):
        for invalid in ([], {"": []}, {"x": "y"}, {"x": [None]}, {"x": [" "]}):
            with self.subTest(invalid=invalid), self.assertRaises(ValueError):
                index(invalid)

    def test_cli_preserves_report_in_strict_mode(self):
        proc = subprocess.run([sys.executable, "backlinks.py", "notes.json", "--strict"],
                              cwd=Path(__file__).resolve().parent, capture_output=True, text=True)
        self.assertEqual(proc.returncode, 1)
        self.assertEqual(json.loads(proc.stdout)["missing"], {"appendix": ["essay"]})


if __name__ == "__main__":
    unittest.main()
