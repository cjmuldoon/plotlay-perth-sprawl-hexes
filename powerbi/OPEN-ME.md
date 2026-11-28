# Opening the Power BI report

`PerthSprawlHexes.pbip` is a Power BI Project: the report (`PerthSprawlHexes.Report`, PBIR format) and the semantic model (`PerthSprawlHexes.SemanticModel`, TMDL) saved as text, so the repo can show every change. Power BI Desktop opens it like a `.pbix`.

## What you need

- Power BI Desktop for Windows, a recent version (2026). If Desktop is older than about mid 2025, turn on **File, Options and settings, Options, Preview features, Power BI Project (.pbip) save option** and **Store reports using enhanced metadata format (PBIR)**, then restart Desktop.
- The repo folder on the Windows machine.

## Open it

1. In Windows, open File Explorer and go to the repo's `powerbi` folder.
2. Double-click `PerthSprawlHexes.pbip`, or in Desktop: **File, Open report, Browse reports**, file type *Power BI project files (\*.pbip)*.
3. The visuals are empty the first time. Select **Refresh** on the Home ribbon.
   - By default the data is read from the repo's public copy on GitHub (`DataFolder` is `https://raw.githubusercontent.com/cjmuldoon/plotlay-perth-sprawl-hexes/main/data/`). If Desktop asks how to connect, choose **Anonymous** and **Connect**.
   - To read the files on disk instead: **Home, Transform data, Edit parameters**, set `DataFolder` to the full path of the repo's `data` folder **ending with a backslash**, then **OK** and **Apply changes**.
   - If Desktop warns about privacy levels, choose **Ignore privacy levels** for this file (all sources are public open data) or set them to Public.
4. Check the numbers (below).

If the report was updated while open, close Power BI and reopen the .pbip rather than using Apply external changes.

## Check the numbers after Refresh

After **Refresh**:

| Where | Should read |
|---|---|
| Card: Residents of Greater Perth | 2,116,396 |
| Card: At 2,000 a km² or more | 929,134 |
| Card: Hexagons at 2,000 a km² or more | 195 |
| Bars, first and last | Sydney 3,873, Perth 1,989 |
| Table, Perth: a tenth live beyond | 42.5 km |

## The model

- `Hexagons` (`data/hexagons.csv`): one row per hexagon 1.5 km across over Greater Perth.
- `Cities` (`data/cities.csv`): one row per city.
- `BySize` (`data/density_by_size.csv`): each city's people-weighted density at three hexagon sizes.
- `Bands` (`data/distance_bands_perth.csv`): Perth's residents by distance from the GPO, 5 km at a time.

## The map

- **Shape Map.** The custom map is saved inside the report, a copy of `data/hexagons.topojson` (the hexagons with residents) keyed by `key`, with Greater Perth drawn round it in a pale ground tone. Yellow to dark red is residents per km² of land.
- If the map shows the United States, or comes up empty: select the map, **Format visual**, **Visual**, **Map settings**, **Map type: Custom map**, **Add map type**, choose `..\data\hexagons.topojson`, then drag the fields back: Location `Hexagons[key]`, Color saturation `[Density]`. If the Shape Map is not in the Visualizations pane, turn it on in **File, Options and settings, Options, Preview features, Shape map visual** and restart Desktop.

## What the numbers are

Residents as counted in the 2021 Census (persons usually resident by mesh block), each mesh block's residents at its centroid. See the README.
