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
// A check on the hexagons: the people-weighted density with each mesh block as its own unit (residents over the
// block's own area, from its outline), for the five cities. A different unit gives different numbers; the question is
// whether the order of the cities holds. Also each city's residents re-summed from the CSV-ready rows.
//   node checks/mb_density.mjs
import fs from 'node:fs';
import path from 'node:path';
const B = path.dirname(path.dirname(new URL(import.meta.url).pathname));
const R = 6371008.8, rad = Math.PI / 180, out = {};
for (const id of ['perth', 'sydney', 'melbourne', 'brisbane', 'adelaide']) {
    const J = JSON.parse(fs.readFileSync(path.join(B, `../transit-45-minutes-build/out/people-${id}.json`), 'utf8'));
    let tot = 0, pwd = 0, small = 0;
    for (const b of J.blocks) {
        if (!(b.people > 0)) continue;
        let A = 0;
        for (const ring of b.rings) { const la0 = ring[0][0], kx = R * rad * Math.cos(la0 * rad), ky = R * rad; const pts = ring.map(([la, ln]) => [ln * kx, la * ky]); let a = 0; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) a += pts[j][0] * pts[i][1] - pts[i][0] * pts[j][1]; A += Math.abs(a) / 2; }
        const km2 = Math.max(A / 1e6, 0.0005); if (A / 1e6 < 0.0005) small++;
        tot += b.people; pwd += b.people * (b.people / km2);
    }
    out[id] = { residents: Math.round(tot), people_weighted_mesh_block: Math.round(pwd / tot), tiny_blocks_floored: small };
    console.log(id, JSON.stringify(out[id]));
}
fs.writeFileSync(path.join(B, 'checks/mb_density.json'), JSON.stringify(out, null, 1));
