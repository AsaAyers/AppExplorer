# Mall floor plan SVG generator

`gen-mall-plan-svg.js` generates the standalone "AppExplorer Mall — Floor Plan"
SVG (`appexplorer-mall-plan.svg`). The plan is a code-map board imagined as a
fictional mall: five hallway-carved sections (A Platform, B Services,
C Interface, D Tool Works, E Operations), 12 named system stores, 18 numbered
ambience shops, two dashed vacant parcels, a central plaza, and a legend.

## Regenerate

```sh
node assets/mall-floor-plan/gen-mall-plan-svg.js
```

The script writes `appexplorer-mall-plan.svg` next to itself. No dependencies.

## Notes

- Every store and shop is a `<g>` with a stable `id` (`store-a1` … `store-e8`),
  `data-letter` (the display code, e.g. `A1`), and `data-name`. Legend rows
  carry `data-target` pointing back at their store. Keep these stable —
  external tooling may key off them.
- Hover highlighting (legend ↔ store cross-highlighting) is CSS `:has()` inside
  the file's `<style>` block. It works when the SVG is rendered as live SVG
  (opened directly in a browser); it goes inert if the SVG is embedded as an
  image.
- A paired HTML artifact version lives in the Obvious project
  (`gen-mall-plan-v3.js`, not committed here); the two share the same store
  data, so update both together when the plan changes.
