# The data

Everything in `data/` is made from Australian Bureau of Statistics data and is under Creative Commons Attribution 4.0
(`../NOTICE` has the credit to keep). No OpenStreetMap data is used.

| File | Rows | What |
|---|---:|---|
| `hexagons.geojson` | 3562 | Greater Perth in hexagons 1.5 km across (flat to flat, 1.95 km² each), WGS84: `key` (the hexagon's place in the grid, for example `H-34_42`), `residents` (2021 Census residents whose mesh block centroid falls in it), `residents_per_km2` (per km² of land in the hexagon), `km_from_centre` (the average distance of its residents from the Perth GPO), `land_km2`, `land_pct` (the share of the hexagon inside Greater Perth's land) |
| `hexagons.csv` | 3562 | The same columns without the shapes |
| `hexagons.topojson` | 1341 | The hexagons with residents, keyed by `key`, for Power BI's Shape Map |
| `mesh_blocks_perth.csv` | 21067 | Greater Perth's mesh blocks with residents: `code` (ABS mesh block code, 2021), `lat`, `lng` (the block's area-weighted centroid), `persons` (persons usually resident), `km_from_centre` (from the Perth GPO). The table the hexagons were filled from |
| `cities.csv` | 5 | Perth, Sydney, Melbourne, Brisbane and Adelaide (their Greater Capital City areas): `centre_lat`, `centre_lng` (the GPO or its equivalent), `mesh_blocks` (with residents), `residents`, `half_beyond_km`, `quarter_beyond_km`, `tenth_beyond_km` (the distance from the centre that half, a quarter and a tenth of residents live beyond), `pct_beyond_20km`, `pct_beyond_30km`, `pct_beyond_40km`, `people_weighted_density_1km` (residents per km², people-weighted, over hexagons 1 km across), `pct_at_2500_or_more_1km`, `pct_at_5000_or_more_1km` (residents living in hexagons at that density or more), `people_weighted_density_mesh_block` (the same measure with each mesh block as its own unit) |
| `density_by_size.csv` | 15 | Each city at three hexagon sizes, 1, 1.5 and 2 km across: `hex_m`, `hex_km2`, `hexagons` (with residents), `people_weighted_density`, `pct_at_2500_or_more`, `pct_at_5000_or_more` |
| `distance_bands_perth.csv` | 14 | Perth's residents by distance from the GPO, 5 km at a time |
| `checks_mesh_block.csv` | 5 | The people-weighted density with mesh blocks as the unit next to 1 km hexagons |
| `numbers.json` | | Every figure above as one file |
| `greater_perth.geojson` | 1 | Greater Perth (ABS GCCSA 5GPER), simplified to about 50 m: the grid's area |

The people-weighted density is the density the average resident lives at: each resident takes the density of their own
hexagon (residents over the hexagon's area), averaged over all residents. For the five-city comparison the hexagon's
area is the whole hexagon, land or water, the same for every city; on the Perth map it is the land in the hexagon. The
measure depends on the unit it is counted in, so it is given at three hexagon sizes and with mesh blocks.
