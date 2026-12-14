// GLB export in Node: FileReader polyfill, soup-to-mesh conversion, and the binary file write.
import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { mkdirSync, writeFileSync } from "node:fs";

// Node polyfill so GLTFExporter can build a binary GLB.
globalThis.FileReader = class {
  _done(r) { this.result = r; this.onload?.({ target: this }); this.onloadend?.({ target: this }); }
  readAsArrayBuffer(b) { b.arrayBuffer().then((r) => this._done(r)); }
  readAsDataURL(b) {
    b.arrayBuffer().then((r) => this._done(`data:${b.type || "application/octet-stream"};base64,${Buffer.from(r).toString("base64")}`));
  }
};

export const material = (name, extra = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0, name, ...extra });

function toMesh(s, name, mat) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(s.pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(s.col, 3));
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); m.name = name; return m;
}

async function save(path, group, tris, opts = {}) {
  const glb = await new GLTFExporter().parseAsync(group, { binary: true, ...opts });
  mkdirSync(path.slice(0, path.lastIndexOf("/")), { recursive: true });
  writeFileSync(path, Buffer.from(glb));
  console.log(`${path.slice(path.lastIndexOf("/") + 1)}: ${tris} triangles, ${(glb.byteLength / 1024).toFixed(1)} KB`);
  return tris;
}

// parts: [{ soup, name, material }]. Writes one binary GLB with a named group and returns the triangle count.
export async function writeGlb(path, groupName, parts) {
  const group = new THREE.Group(); group.name = groupName;
  for (const p of parts) group.add(toMesh(p.soup, p.name, p.material));
  return save(path, group, parts.reduce((n, p) => n + p.soup.tris, 0));
}

// For models that code animates. nodes: [{ name, at, parts, children }], where `at` is the node's pivot
// (a Vector3 in model space), `parts` are { soup, name, material } built in model space, and `children`
// are nested nodes. Each node becomes a named group translated to its pivot (relative to its parent's
// pivot) with its meshes shifted back, so rotating a node turns it about its joint. Share one material
// object between nodes to export it once. Returns the triangle count.
export async function writeRig(path, rootName, nodes) {
  const root = new THREE.Group(); root.name = rootName;
  let tris = 0;
  const add = (parent, node, base) => {
    const g = new THREE.Group(); g.name = node.name;
    g.position.copy(node.at).sub(base);
    g.position.set(...g.position.toArray().map((v) => Math.round(v * 1e6) / 1e6));
    for (const p of node.parts ?? []) {
      const m = toMesh(p.soup, p.name, p.material);
      m.geometry.translate(-node.at.x, -node.at.y, -node.at.z);
      g.add(m); tris += p.soup.tris;
    }
    for (const c of node.children ?? []) add(g, c, node.at);
    parent.add(g);
  };
  for (const n of nodes) add(root, n, new THREE.Vector3());
  // trs: nodes carry plain translations (not matrices), which read and animate more simply.
  return save(path, root, tris, { trs: true });
}
