# GitHub automation

- `workflows/site-checks.yml`: static quality checks.
- `workflows/zad-background-guard.yml`: read-only deployed-site audit.
- `workflows/zad-contributor-bot.yml`: contributor welcome and review guidance.
- `scripts/zad_background_guard.py`: read-only link/resource checker.
- `scripts/zad_contributor_bot.py`: heuristic pull-request reviewer; it does not execute contributor code, edit site files, or merge pull requests.

Automation names and triggers are referenced by other workflows. Avoid renaming workflow files or workflow names without updating dependent triggers.
