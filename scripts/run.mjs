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
// Perth as hexagons: how spread out Perth is, from the 2021 Census mesh block counts (ABS, CC BY 4.0), next to Sydney,
// Melbourne, Brisbane and Adelaide worked out the same way. For each city:
//   - each mesh block's residents at its centroid (area-weighted, in metres round the city centre);
//   - the distance from the city centre (the GPO or its equivalent, the points Australia as hexagons uses) that half,
//     a quarter and a tenth of residents live beyond, and the shares beyond 20, 30 and 40 km;
//   - the residents binned into hexagons with Plotlay's own binning (core/hexatlas.js pointCell, the same cells as the
//     app's grid), at 1, 1.5 and 2 km across: the people-weighted density (the density the average resident lives at,
//     sum of residents x their hexagon's residents per km², over all residents) and the share living at 2,500 and
//     5,000 or more a km². Hexagon area is the whole hexagon, land or water, the same for every city.
// Writes numbers.json and out/mesh_blocks_perth.csv (code, lat, lng, persons, km_from_centre), the table the example's
// hexagons are filled from.
//   node run.mjs <app repo>
import fs from 'node:fs';
import path from 'node:path';
const [REPO] = process.argv.slice(2);
const B = path.dirname(new URL(import.meta.url).pathname);
const HX = await import(path.join(REPO, 'src/core/hexatlas.js'));
const PEOPLE = path.join(B, '../transit-45-minutes-build/out');
const CITIES = [['perth', 'Perth', '5GPER', -31.9523, 115.8613], ['sydney', 'Sydney', '1GSYD', -33.8688, 151.2093], ['melbourne', 'Melbourne', '2GMEL', -37.8136, 144.9631], ['brisbane', 'Brisbane', '3GBRI', -27.4698, 153.0251], ['adelaide', 'Adelaide', '4GADE', -34.9285, 138.6007]];
const SIZES = [1000, 1500, 2000];
const R = 6371008.8, rad = Math.PI / 180;
const hav = (la1, ln1, la2, ln2) => { const a = Math.sin(((la2 - la1) * rad) / 2) ** 2 + Math.cos(la1 * rad) * Math.cos(la2 * rad) * Math.sin(((ln2 - ln1) * rad) / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(a)); };
const r1 = (x) => Math.round(x * 10) / 10;
function wq(vals, w, qs) { const ix = vals.map((_, i) => i).sort((a, b) => vals[a] - vals[b]), tot = w.reduce((s, x) => s + x, 0); const out = []; let acc = 0, k = 0; for (const i of ix) { acc += w[i]; while (k < qs.length && acc >= qs[k] * tot) { out.push(vals[i]); k++; } } return out; }
const out = { made: '2026-11-28', census: '2021 Census of Population and Housing, persons usually resident by mesh block', cities: {} };
for (const [id, name, code, la0, ln0] of CITIES) {
    const J = JSON.parse(fs.readFileSync(path.join(PEOPLE, `people-${id}.json`), 'utf8'));
    if (J.gccsa !== code) throw new Error(`${id}: ${J.gccsa}`);
    const kx = R * rad * Math.cos(la0 * rad), ky = R * rad;
    const toM = (la, ln) => [(ln - ln0) * kx, (la - la0) * ky];
    const rows = [];
    for (const b of J.blocks) {
        if (!(b.people > 0)) continue;
        // area-weighted centroid of the block's outer rings, in metres round the centre
        let A = 0, cx = 0, cy = 0;
        for (const ring of b.rings) { const pts = ring.map(([la, ln]) => toM(la, ln)); for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const c = pts[j][0] * pts[i][1] - pts[i][0] * pts[j][1]; A += c; cx += (pts[j][0] + pts[i][0]) * c; cy += (pts[j][1] + pts[i][1]) * c; } }
        let x, y; if (Math.abs(A) > 1e-6) { x = cx / (3 * A); y = cy / (3 * A); } else { const pts = b.rings[0].map(([la, ln]) => toM(la, ln)); x = pts.reduce((s, q) => s + q[0], 0) / pts.length; y = pts.reduce((s, q) => s + q[1], 0) / pts.length; }
        const la = la0 + y / ky, ln = ln0 + x / kx;
        rows.push({ code: b.code, la, ln, x, y, p: b.people, km: hav(la0, ln0, la, ln) / 1000 });
    }
    const tot = rows.reduce((s, r) => s + r.p, 0);
    const [q50, q75, q90] = wq(rows.map((r) => r.km), rows.map((r) => r.p), [0.5, 0.75, 0.9]);
    const beyond = (km) => r1((100 * rows.filter((r) => r.km > km).reduce((s, r) => s + r.p, 0)) / tot);
    const dens = {};
    for (const s of SIZES) {
        const cells = new Map(); for (const r of rows) { const k = HX.pointCell([r.x, r.y], s).key; cells.set(k, (cells.get(k) || 0) + r.p); }
        const km2 = HX.hexAreaM2(s) / 1e6; let pwd = 0, over2500 = 0, over5000 = 0;
        for (const v of cells.values()) { const d = v / km2; pwd += v * d; if (d >= 2500) over2500 += v; if (d >= 5000) over5000 += v; }
        dens[s] = { hexagons: cells.size, hex_km2: Math.round(km2 * 1000) / 1000, people_weighted: Math.round(pwd / tot), share_2500: r1((100 * over2500) / tot), share_5000: r1((100 * over5000) / tot) };
    }
    out.cities[id] = { name, gccsa: code, centre: [la0, ln0], mesh_blocks: rows.length, residents: Math.round(tot), half_beyond_km: r1(q50), quarter_beyond_km: r1(q75), tenth_beyond_km: r1(q90), beyond_20: beyond(20), beyond_30: beyond(30), beyond_40: beyond(40), density: dens };
    console.log(name, JSON.stringify(out.cities[id]));
    if (id === 'perth') {
        const csv = ['code,lat,lng,persons,km_from_centre', ...rows.map((r) => `${r.code},${r.la.toFixed(6)},${r.ln.toFixed(6)},${Math.round(r.p)},${r1(r.km)}`)].join('\n') + '\n';
        fs.mkdirSync(path.join(B, 'out'), { recursive: true }); fs.writeFileSync(path.join(B, 'out/mesh_blocks_perth.csv'), csv);
        // residents by distance band from the centre, 5 km at a time (the chart's rows)
        const bands = []; for (let k = 0; k < 70; k += 5) { const v = rows.filter((r) => r.km >= k && r.km < k + 5).reduce((s, r) => s + r.p, 0); bands.push({ from_km: k, to_km: k + 5, residents: Math.round(v) }); }
        out.cities[id].by_distance = bands;
    }
}
fs.writeFileSync(path.join(B, 'numbers.json'), JSON.stringify(out, null, 1));
