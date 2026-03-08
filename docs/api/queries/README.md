# API Query Documentation

This section documents SQL/query behavior used by API modules.

## Scope

- Query inputs and expected filters
- Output shape assumptions used by processors
- Performance notes for high-volume endpoints

## Related Module Docs

- [Accumulate Module](../../modules/accumulate.md)
- [Report Module](../../modules/report.md)
- [Ninebox Module](../../modules/ninebox.md)

## Notes

- Keep query docs aligned with actual files under `src/modules/**/queries/`.
- When query columns or aliases change, update both processors and docs in the same change set.
