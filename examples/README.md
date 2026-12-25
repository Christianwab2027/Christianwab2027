[← Christian Hansen](../README.md)

# Three small programs

These examples were prepared with AI assistance for this profile. The window model accompanies a proposed patch to [Insight OS](https://github.com/Christianwab2027/christian-hansen-os). The Python and SQL examples are independent demonstrations with invented inputs.

Run from the repository root using Node 22.16 or later and Python 3.9+ with SQLite 3.25+. No package installation or network access is needed.

## 1. Which window should Escape close?

[Playground](windows/demo/AB.md) · [Implementation](windows/stack.ts) · [Tests](windows/stack.test.mjs) · [Before and after](windows/README.md)

```sh
node --experimental-strip-types --test examples/windows/stack.test.mjs
```

Five tests cover restoration, minimizing, immutable updates and a comparison against a second model. Node 22 may print a warning about its TypeScript support.

## 2. Which notes refer to this quotation?

[CLI](backlinks/backlinks.py) · [Fixture](backlinks/notes.json) · [Tests](backlinks/test_backlinks.py)

```sh
python3 examples/backlinks/backlinks.py examples/backlinks/notes.json
python3 -B -m unittest discover -s examples/backlinks
```

Look for `essay` and `seminar` under `incoming.quote`. The repeated reference counts once. The missing appendix appears under `missing`. Add an empty array for the appendix and run again. The reference now resolves.

The input maps exact note IDs to arrays of outgoing IDs. Self-links are ignored. The index scans each edge once before sorting the result. Passing `--strict` returns exit code 1 for unresolved links so an automated check can fail. Invalid input returns 2. This tool reads JSON, not the private Retain:able database.

## 3. Can deliveries identify sales?

[Query](inventory/stock.sql) · [Runner](inventory/run.py) · [Research context](../work/excise.md)

```sh
python3 examples/inventory/run.py
```

The runner uses an in-memory database and checks all four rows. A and B imply sales of 100 and 80. For C, the first observation has no prior stock and the next skips a period. Both stay unknown. The calculation assumes no other stock movements.

## Check the profile

```sh
node --experimental-strip-types scripts/demo.mjs --check
node --experimental-strip-types scripts/trace.mjs --check
python3 scripts/check.py
```

The [workflow](../.github/workflows/check.yml) runs all checks with read-only repository access.

## Project notes

[Insight OS](../work/christian-hansen-os.md) · [SAT Studio](../work/christian-sat-studio.md) · [Nexus](../work/nexus-personal-crm.md) · [Insightus](../work/insightus-calendar.md)

[Insight Create](https://insight-create.vercel.app/) · [Insightus Calendar](https://insightus-calendar.vercel.app/)
