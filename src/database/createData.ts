import * as dotenv from 'dotenv';
dotenv.config();



import * as fs from "fs/promises";
import * as path from "path";
import TaxonRepository from "../api/repositories/TaxonRepository";


const TAXON_FILE = path.join(process.cwd(), "data", "taxons.json");

// Fonction qui trie les taxons pour respecter les contraintes FK
async function sortTaxonsByParentFirst() {
  const raw = await fs.readFile(TAXON_FILE, "utf8");
  const nodes = JSON.parse(raw);

  const map = new Map(nodes.map((n: any) => [n.id, n]));
  const sorted: any[] = [];

  function addWithParents(node: any) {
    if (sorted.includes(node)) return;
    if (node.parentId && map.has(node.parentId)) {
      addWithParents(map.get(node.parentId));
    }
    sorted.push(node);
  }

  nodes.forEach(addWithParents);
  return sorted;
}

async function runImport() {
  try {
    const allTaxons = await sortTaxonsByParentFirst();
    console.log(`Ready to bulk insert ${allTaxons.length} taxons…`);

    const records = allTaxons.map((t: any) => ({
      id: t.id,
      name: t.name,
      parentId: t.parentId,
      commonName: t.commonNames ?? [],
      type: t.rank
    }));

    await TaxonRepository.bulkInsertTaxons(records);

    console.log("Bulk insert terminé !");
  } catch (err) {
    console.error("Erreur lors du bulk import :", err);
  }
}

runImport();