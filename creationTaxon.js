import fs from "fs/promises";
import path from "path";
import fetch from "node-fetch";

const DATA_PATH = path.join(process.cwd(), "data", "taxons.json");
const API_URL = "http://localhost:3001/api/v1/admin";

async function loadAndSort() {
  const raw = await fs.readFile(DATA_PATH, "utf8");  // ⬅ ici
  const nodes = JSON.parse(raw);
  const map = new Map(nodes.map(n => [n.id, n]));
  const sorted = [];

  function addWithAncestors(node) {
    if (sorted.includes(node)) return;
    if (node.parentId && map.has(node.parentId)) {
      addWithAncestors(map.get(node.parentId));
    }
    sorted.push(node);
  }

  nodes.forEach(addWithAncestors);
  return sorted;
}

async function createTaxon(taxon) {
    if (taxon.rank == "no rank") return;

  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: taxon.id,
      name: taxon.name,
      parentId: taxon.parentId,
      commonName: taxon.commonNames,
      type: taxon.rank,
    }),
  });
  const json = await res.json();
}

async function main() {
  const list = await loadAndSort();
  console.log(`➡ Inserting ${list.length} taxons…`);

  let length = list.length;
  let i = 0;
  
  for (const t of list) {
    await createTaxon(t);

    if (i % 1000 == 0) {
        console.log(i + "/" + length);
    }

    i++;
  }
  console.log("🎉 Done!");
}

main();
