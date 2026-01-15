import Taxon, {
  TaxonInput,
  TaxonFlatOutput,
  TaxonCommonAncestorsDistance,
  TaxonTree,
  TaxonLongestDistance,
} from "../models/Taxon";

import { db } from "../../database/config";

import { Op, QueryTypes, literal } from "sequelize";

export interface ITaxonRepository {
  createTaxon(payload: TaxonInput): Promise<TaxonFlatOutput>;
  getTaxonById(id: string): Promise<TaxonFlatOutput | null>;
}

class TaxonRepository implements ITaxonRepository {
  async createTaxon(payload: TaxonInput): Promise<TaxonFlatOutput> {
    const taxon = await Taxon.create(payload);
    // retourné en POJO (plain object)
    const plain = taxon.get({ plain: true });
    return plain as TaxonFlatOutput;
  }

  async getTaxonById(id: string): Promise<TaxonFlatOutput | null> {
    const taxon = await Taxon.findByPk(id);
    if (!taxon) return null;
    return taxon.get({ plain: true }) as TaxonFlatOutput;
  }

  async bulkInsertTaxons(taxons: any[]) {
    // Sequelize bulkCreate : insère tout d’un coup
    await Taxon.bulkCreate(taxons, {
      validate: true,       // vérifie les contraintes de validation
      ignoreDuplicates: true // ignore les doublons si tu veux
    });
  }

  async getAllAncestors(id: string) : Promise<string[]> {
    const ancestors : string[] = [];

    let currentTaxon = await Taxon.findByPk(id);
    let currentId = currentTaxon?.parentId; 

    while (currentId) {
        ancestors.push(currentId);
        currentTaxon = await Taxon.findByPk(currentId);
        currentId = currentTaxon?.parentId;
    }

    return ancestors;
  }

    async getCommonAncestorTreeWithDistance(id1: string, id2: string): Promise<TaxonCommonAncestorsDistance | null> {
        const ancestors1 = [id1, ...(await this.getAllAncestors(id1))];
        const ancestors2 = [id2, ...(await this.getAllAncestors(id2))];

        const commonAncestorId = ancestors1.find(id =>
            ancestors2.includes(id)
        );

        if (!commonAncestorId) return null;

        const distanceFromId1 = ancestors1.indexOf(commonAncestorId);
        const distanceFromId2 = ancestors2.indexOf(commonAncestorId);
        const totalDistance = distanceFromId1 + distanceFromId2;

        const path1 = ancestors1
            .slice(0, distanceFromId1 + 1)
            .reverse();

        const path2 = ancestors2
            .slice(0, distanceFromId2 + 1)
            .reverse();

        const buildBranch = async (path: string[]): Promise<TaxonTree> => {
            const taxons = await Taxon.findAll({
            where: { id: path },
            });

            const map = new Map<string, TaxonTree>();

            taxons.forEach(t => {
            map.set(t.id, {
                id: t.id,
                name: t.name,
                commonName: t.commonName,
                children: [],
                type: t.type
            });
            });

            for (let i = 0; i < path.length - 1; i++) {
                map.get(path[i])!.children.push(map.get(path[i + 1])!);
            }

            return map.get(path[0])!;
        };

        const branch1 = await buildBranch(path1);
        const branch2 = await buildBranch(path2);

        const tree: TaxonTree = {
            id: branch1.id,
            name: branch1.name,
            commonName: branch1.commonName,
            children: [
            branch1.children[0],
            branch2.children[0],
            ].filter(Boolean),
            type: branch1.type
        };

            return {
                distance: totalDistance,
                ratio: 1 - (totalDistance / 28),
                tree,
            };
        }

    async getLongestDistance(id: string): Promise<TaxonLongestDistance> {
          const result = await db.query<{ distance: number }>(
            `WITH RECURSIVE subtree AS (
                SELECT id, "parentId", 0 AS depth
                FROM taxons
                WHERE id = :id

                UNION ALL

                SELECT t.id, t."parentId", s.depth + 1
                FROM taxons t
                INNER JOIN subtree s ON t."parentId" = s.id
                )
                SELECT MAX(depth) AS distance
                FROM subtree;`,
            {
                replacements: { id: id },
                type: QueryTypes.SELECT,
            }
            );

        const distance = Number(result[0]?.distance ?? 0);
        console.log(distance);
        return { distance };
    }


  async search(search: string): Promise<TaxonFlatOutput[]> {
    const result = await db.query<TaxonFlatOutput>(
      `
      SELECT id, name, "commonName"
FROM taxons
WHERE type IN ('genus', 'species')
  AND (
        name ILIKE '%' || :search || '%'
        OR (
            "commonName" IS NOT NULL
            AND EXISTS (
                SELECT 1
                FROM unnest("commonName") AS cn
                WHERE cn ILIKE '%' || :search || '%'
            )
        )
      )
ORDER BY name
LIMIT 10;
      `,
      {
        replacements: { search },
        type: QueryTypes.SELECT,
      }
    );

    return result; // renvoie un tableau de TaxonFlatOutput
  }

  async findRandomGenusOrSpecies() : Promise<TaxonFlatOutput> {
    const result = await db.query<TaxonFlatOutput>(
        `   
        SELECT id, name, "commonName", "parentId", type
        FROM taxons
        WHERE type IN ('genus', 'species')
        AND array_length("commonName", 1) > 0
        ORDER BY RANDOM()
        LIMIT 1;
        `,
        {
            type: QueryTypes.SELECT,
        }
    )

    return result[0];
  }

}

export default new TaxonRepository();
