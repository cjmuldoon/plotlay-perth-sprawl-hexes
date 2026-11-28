# Perth as hexagons: where 2.1 million people live

Greater Perth's 2,116,396 residents in the 2021 Census, counted by mesh block and summed into hexagons 1.5 km across, and how spread out Perth is next to Sydney, Melbourne, Brisbane and Adelaide, worked out the same way. **Live version, with an interactive map:** [getplotlay.com/showcase/perth-sprawl-hexes](https://www.getplotlay.com/showcase/perth-sprawl-hexes/)

![Residents per km² of land in hexagons 1.5 km across](visuals/map_hexagons.png)

**Half of Perth's residents live in the densest 231 hexagons, on 433 km² of the 6,420 km² of land in the grid.** 929,134 residents (44%) live in the 195 hexagons at 2,000 a km² or more, on 367 km² of land. Across all 3,562 hexagons, residents live 20.5 km from the city centre on average.

Measured by the density the average resident lives at, **Perth is the least dense of the five cities at every hexagon size** (1, 1.5 and 2 km across). Counted mesh block by mesh block instead, Adelaide comes in a little under Perth (3,171 against 3,390 a km²), so Perth is the lowest at hexagon scale only.

[Plotlay](https://www.getplotlay.com) filled the hexagons with its hexagons-from-a-table tool. The numbers are as counted in the 2021 Census.

[![Open in Plotlay](https://img.shields.io/badge/Open_in-Plotlay-1d4f91)](https://app.plotlay.io/?example=perth-sprawl-hexes)

## How far out residents live

The distance from each city's centre that half, a quarter and a tenth of its residents live beyond:

| City | Residents | Half beyond (km) | A quarter beyond (km) | A tenth beyond (km) | Beyond 30 km |
|---|---:|---:|---:|---:|---:|
| Perth | 2,116,396 | 15.9 | 25.8 | 42.5 | 20.0% |
| Sydney | 5,230,011 | 20.7 | 33.7 | 49.0 | 30.8% |
| Melbourne | 4,917,585 | 20.3 | 30.8 | 43.6 | 26.2% |
| Brisbane | 2,526,210 | 18.1 | 27.6 | 37.7 | 19.6% |
| Adelaide | 1,386,882 | 12.0 | 19.9 | 29.2 | 8.1% |

Half of Perth lives within 15.9 km of the GPO, closer in than Sydney, Melbourne or Brisbane; only Adelaide is closer. The outer tenth of Perth lives beyond 42.5 km, further out than Brisbane's or Adelaide's and close to Melbourne's: Perth's residents are spread thinly along a long coast.

![How far out residents live](visuals/five_cities_distance.png)

Perth's residents by distance from the GPO:

| From the GPO | Residents |
|---|---:|
| 0 to 5 km | 167,348 |
| 5 to 10 km | 383,473 |
| 10 to 15 km | 438,381 |
| 15 to 20 km | 351,693 |
| 20 to 25 km | 225,040 |
| 25 to 30 km | 127,252 |
| 30 to 35 km | 95,149 |
| 35 to 40 km | 77,203 |
| 40 to 45 km | 75,539 |
| 45 to 50 km | 34,019 |
| 50 to 55 km | 25,485 |
| 55 to 60 km | 19,146 |
| 60 to 65 km | 22,786 |
| 65 to 70 km | 43,258 |

## The density the average resident lives at

People-weighted density, residents per km²:

| City | Hexagons 1 km across | 1.5 km | 2 km | Mesh blocks |
|---|---:|---:|---:|---:|
| Perth | 1,989 | 1,799 | 1,663 | 3,390 |
| Sydney | 3,873 | 3,495 | 3,235 | 9,113 |
| Melbourne | 2,890 | 2,658 | 2,531 | 6,363 |
| Brisbane | 2,144 | 1,927 | 1,801 | 4,424 |
| Adelaide | 2,048 | 1,911 | 1,803 | 3,171 |

![The density the average resident lives at, by unit](visuals/density_by_unit.png)

The measure depends on the unit it is counted in. Bigger hexagons take in more parks, roads and paddocks, so every city's figure falls as they grow. Mesh blocks are drawn around housing, so the figures are much higher. Perth and Adelaide are close at every unit and swap places between hexagons and mesh blocks; the gap from both to Sydney and Melbourne holds at every unit.

## How it was worked out

- **Residents:** ABS 2021 Census, persons usually resident, by mesh block, for each city's Greater Capital City Statistical Area (ASGS Edition 3). Each mesh block's residents are placed at its area-weighted centroid.
- **The centre:** each city's GPO: Perth -31.9523, 115.8613; Sydney -33.8688, 151.2093; Melbourne -37.8136, 144.9631; Brisbane -27.4698, 153.0251; Adelaide -34.9285, 138.6007. Distances are straight-line, from each mesh block centroid.
- **Half, a quarter and a tenth beyond:** residents sorted by distance; the distance at which the share living further out falls to a half, a quarter and a tenth.
- **Hexagons:** a grid of hexagons over each city (measured flat side to flat side), each mesh block's residents added to the hexagon its centroid falls in.
- **People-weighted density:** Σ (residents in a hexagon × that hexagon's residents per km²) ÷ all residents. It is the density the average resident lives at, and it is not pulled down by empty hexagons as a plain average would be.
- **Areas:** the five-city comparison uses the whole hexagon's area, land or water, the same for every city. The Perth map and its figures use the land in each hexagon (`land_km2`), so a coastal hexagon half in the sea is not shown half as dense as it is.
- **The mesh block check:** the same people-weighted density with each mesh block as its own unit (residents over the mesh block's area).

## Read it carefully

- **As counted in the 2021 Census.** Persons usually resident on Census night, 10 August 2021, by where they live. Perth has grown since.
- **Centroids.** A mesh block's residents all sit at its centroid. Most blocks are small, but a large rural block puts all its residents in one hexagon.
- **The unit matters.** People-weighted density changes with the unit, and the order of Perth and Adelaide changes with it (above).
- **Greater Capital City areas.** Each city is the ABS's Greater Capital City area, which takes in different amounts of rural land around each city. The distance figures depend on where residents live, not on the area's edge, but the outer tenth depends on how far out the area reaches.
- **One centre.** The GPO stands for the city centre. Distances to other centres (Joondalup, Fremantle, Parramatta) are not measured.

## What is in the repository

- `data/`: `checks_mesh_block.csv`, `cities.csv`, `density_by_size.csv`, `distance_bands_perth.csv`, `greater_perth.geojson`, `hexagons.csv`, `hexagons.geojson`, `hexagons.topojson`, `mesh_blocks_perth.csv`, `numbers.json`; described in [data/README.md](data/README.md).
- `python/perth_sprawl_hexes.ipynb`: checks the hexagons add up to the mesh blocks, works out the densest hexagons, draws the map and the two charts, with their outputs (`pip install -r python/requirements.txt`).
- `powerbi/`: a Power BI project (`PerthSprawlHexes.pbip`, PBIR and TMDL). Open `powerbi/OPEN-ME.md` first.
- `scripts/`: the scripts that made `data/` (below).
- `visuals/`: the three figures, drawn by the notebook.

## Reproducing it

[`scripts/run.mjs`](scripts/run.mjs) (the five cities), [`scripts/mb_density.mjs`](scripts/mb_density.mjs) (the mesh block check) and [`scripts/make_example.mjs`](scripts/make_example.mjs) (the Perth grid) are the scripts that made `data/`, kept so the method can be read line by line. They do not run from this repository: they need Plotlay's engine, which is not published as code and is not here. Their inputs, each city's mesh blocks with residents, are made by the scripts in [plotlay-transit-45-minutes](https://github.com/cjmuldoon/plotlay-transit-45-minutes) from ABS downloads. The method above is enough to repeat every figure in any GIS: `data/mesh_blocks_perth.csv` has Perth's centroids and residents.

## Sources and licences

- Residents, mesh blocks and city areas: Australian Bureau of Statistics, 2021 Census mesh block counts and ASGS Edition 3, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Everything in `data/` is derived from them and is under CC BY 4.0.
- Code (notebook, scripts, Power BI project): [MIT](LICENSE). Visuals: CC BY 4.0. Each source and change is in [NOTICE](NOTICE).

This is independent work using open data, not endorsed by the Australian Bureau of Statistics.
