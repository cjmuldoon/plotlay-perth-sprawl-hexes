// NOTE FOR READERS OF THIS REPOSITORY
// This is one of the scripts that made data/, kept here so the method can be read line by line. It does not run from
// this repository alone: it imports Plotlay's engine (src/core/hexatlas.js: pointCell, the hexagon binning, and
// hexFromTable, a table of points binned into a grid of hexagons; agent.js, datalayers.js, tables.js), which is not
// published as code and is not in this repository. Its argument <app repo> is a copy of Plotlay's own source.
// Its other inputs are open data and can be made again:
//   ../transit-45-minutes-build/out/people-<city>.json   each city's mesh blocks with their outlines and residents,
//       made by fetch_mesh_blocks.py and residents_per_mesh_block.py in
//       https://github.com/cjmuldoon/plotlay-transit-45-minutes (scripts/)
//   raw/gccsa_perth.geojson   ABS ASGS Edition 3 Greater Capital City area 5GPER (data/greater_perth.geojson)
// The README's method section is enough to repeat the figures in any GIS.
//
// The in-app example templates/perth-sprawl-hexes: Greater Perth as hexagons 1.5 km across, filled from a table of
// the 2021 Census mesh blocks (each block's residents at its centroid, out/mesh_blocks_perth.csv, 21,067 rows) with
// Plotlay's hexagons-from-a-table (core/hexatlas.js hexFromTable): residents, residents per km² of land, and the
// average distance from the city centre. The table stays with the project as an Analysis table (a file, not the
// project), so the hexagons can be filled again in the app; the project itself holds only the grid. A second small
// table compares Perth with Sydney, Melbourne, Brisbane and Adelaide (numbers.json).
//   node make_example.mjs <plotlay repo>
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [PL] = process.argv.slice(2);
const B = path.dirname(new URL(import.meta.url).pathname);
const im = (f) => import(pathToFileURL(path.join(PL, f)).href);
const A = await im('src/core/agent.js'), D = await im('src/core/datalayers.js'), S = await im('src/core/datastyle.js'), HX = await im('src/core/hexatlas.js'), T = await im('src/core/tables.js'), J = await im('src/core/datajoin.js'), VW = await im('src/core/views.js');
const N = JSON.parse(fs.readFileSync(path.join(B, 'numbers.json'), 'utf8')), P = N.cities.perth;
const ABS = 'Based on ABS data: 2021 Census of Population and Housing, persons usually resident by mesh block; ASGS Edition 3. Australian Bureau of Statistics, CC BY 4.0';
const p = A.newProject({ name: 'Perth as hexagons: where 2.1 million people live', lat: P.centre[0], lng: P.centre[1] });
p.basemap = 'quiet';
p.settings.origin = { lat: P.centre[0], lng: P.centre[1] };
const f = A.frameOf(p), toM = (r) => r.map(([ln, la]) => f.toM([la, ln]));
// the area: Greater Perth
const area = D.createDataLayer(p, { name: 'Greater Perth', prefix: 'G' });
const g0 = JSON.parse(fs.readFileSync(path.join(B, 'raw/gccsa_perth.geojson'), 'utf8')).features[0].geometry;
const polys = g0.type === 'Polygon' ? [g0.coordinates] : g0.coordinates;
D.addDataShapes(p, { layer: area.id, order: 'as-is', shareKeys: true, shapes: polys.map((poly) => ({ ring: toM(poly[0].slice(0, -1)), holes: poly.slice(1).map((h) => toM(h.slice(0, -1))), key: 'Greater Perth', props: { name: 'Greater Perth' } })) });
area.attribution = 'Greater Capital City Statistical Area: ABS ASGS Edition 3, CC BY 4.0';
{ const lay = p.layers.find((x) => x.id === area.layerId); if (lay) lay.visible = false; }
// the centre
const cc = D.createDataLayer(p, { name: 'Perth city centre', prefix: 'C', digits: 1 });
D.addDataShapes(p, { layer: cc.id, order: 'as-is', shapes: [{ point: f.toM(P.centre), key: 'Perth GPO', props: { name: 'Perth GPO' } }] });
// the mesh blocks as a table of points (kept as a file, as the app keeps a pasted or imported table)
const lines = fs.readFileSync(path.join(B, 'out/mesh_blocks_perth.csv'), 'utf8').trim().split('\n');
const table = { name: 'Mesh blocks, 2021 Census', columns: [{ name: 'code', type: 'text' }, { name: 'lat', type: 'number' }, { name: 'lng', type: 'number' }, { name: 'persons', type: 'number' }, { name: 'km_from_centre', type: 'number' }],
    rows: lines.slice(1).map((l) => { const c = l.split(','); return [c[0], +c[1], +c[2], +c[3], +c[4]]; }) };
const OUT = path.join(PL, 'templates', 'perth-sprawl-hexes'); fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'mesh-blocks-table.json'), J.packTable(table));
const tb = T.addTable(p, { table, blob: 'b_perthmeshblocks21', credit: ABS, id: 'tb_perthmb' }).table;
// the five cities, for charts
const cities = Object.values(N.cities), d1 = (c) => c.density['1000'];
const cmpT = { name: 'Five cities compared', columns: [{ name: 'City', type: 'text' }, { name: 'Residents', type: 'number' }, { name: 'Half live beyond, km', type: 'number' }, { name: 'A tenth live beyond, km', type: 'number' }, { name: 'People-weighted density, per km²', type: 'number' }, { name: 'Living at 2,500 a km² or more, %', type: 'number' }, { name: 'Living at 5,000 a km² or more, %', type: 'number' }],
    rows: cities.map((c) => [c.name, c.residents, c.half_beyond_km, c.tenth_beyond_km, d1(c).people_weighted, d1(c).share_2500, d1(c).share_5000]) };
fs.writeFileSync(path.join(OUT, 'five-cities-table.json'), J.packTable(cmpT));
T.addTable(p, { table: cmpT, blob: 'b_perthfivecities', credit: `${ABS}. Worked out by Plotlay: mesh block residents at their centroids, distances from each city's GPO, people-weighted density over hexagons 1 km across`, id: 'tb_fivecities' });
// the grid and its columns
const g = HX.hexGrid(p, { area: area.id, size: 1500, name: 'Perth as hexagons' });
const loaded = T.sourceTable(p, `table:${tb.id}`, { tables: { [tb.id]: J.unpackTable(J.packTable(table)) }, datasets: {} }, {});
const r1 = HX.hexFromTable(p, { grid: g.id, table: loaded, ref: `table:${tb.id}`, field: 'persons', how: 'sum', column: 'residents' });
const r2 = HX.hexFromTable(p, { grid: g.id, table: loaded, ref: `table:${tb.id}`, field: 'persons', how: 'density', column: 'residents_per_km2' });
const r3 = HX.hexFromTable(p, { grid: g.id, table: loaded, ref: `table:${tb.id}`, field: 'km_from_centre', how: 'mean', weight: 'persons', column: 'km_from_centre' });
console.log('grid', g.cells, 'cells;', r1.total, 'residents,', r1.rows_used, 'rows used,', r1.rows_outside, 'outside');
if (Math.round(r1.total) !== P.residents || r1.rows_outside) throw new Error('the grid lost residents');
HX.setTotals(p, { layer: g.id, totals: [{ field: 'residents', agg: 'sum', label: 'residents' }, { field: 'land_km2', agg: 'sum', label: 'km² of land' }, { field: 'km_from_centre', agg: 'wmean', weight: 'residents', label: 'km from the city centre, on average' }, { agg: 'count', label: 'hexagons' }] });
S.setDataStyle(p, { layer: g.id, by: 'field:residents_per_km2', method: 'manual', breaks: [10, 250, 1000, 2000, 3000, 4000], scale: 'log', palette: 'ylorrd', opacity: 0.7, labels: 'none' });
S.setColumnLabels(p, { layer: g.id, labels: [{ column: 'residents', label: 'Residents' }, { column: 'residents_per_km2', label: 'Residents per km² of land' }, { column: 'km_from_centre', label: 'Km from the city centre' }] });
const gl = D.findDataLayer(p, g.id); gl.atlas = { ...(gl.atlas || {}), histogram: true };
const view = (name, note, center, zoom) => VW.addView(p, { name, mode: 'plan', note, plan: { center, zoom } });
view('Greater Perth', `Residents per km² of land in hexagons 1.5 km across, 2021 Census. Half of Perth's ${P.residents.toLocaleString('en-AU')} residents live more than ${P.half_beyond_km} km from the GPO, one in ten more than ${P.tenth_beyond_km} km.`, [-32.05, 115.86], 9.6);
view('The inner city', 'The densest hexagons: the city, Northbridge, East Perth, Highgate and Mount Lawley, South Perth.', [-31.94, 115.86], 12);
view('The southern coast', 'Rockingham to Mandurah: the far end of the corridor, 45 to 70 km from the GPO.', [-32.4, 115.76], 10.5);
const r5 = (c) => (typeof c[0] === 'number' ? [Math.round(c[0] * 1e5) / 1e5, Math.round(c[1] * 1e5) / 1e5] : c.map(r5));
for (const a of p.annotations) if (a.kind === 'data' && Array.isArray(a.coords)) a.coords = r5(a.coords);
p.view = { center: [-32.05, 115.86], zoom: 9.6 };
fs.writeFileSync(path.join(OUT, 'project.json'), JSON.stringify({ format: 'map-overlay-project', version: 1, project: p, blobs: { b_perthmeshblocks21: 'mesh-blocks-table.json', b_perthfivecities: 'five-cities-table.json' } }));
console.log('project.json', Math.round(fs.statSync(path.join(OUT, 'project.json')).size / 1000), 'KB; table', Math.round(fs.statSync(path.join(OUT, 'mesh-blocks-table.json')).size / 1000), 'KB');
