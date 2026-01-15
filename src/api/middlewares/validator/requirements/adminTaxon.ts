import { body, param } from 'express-validator';

const adminTaxonsRequirement = {
    createTaxons: [
        body('name').isString(),
        body('id').isString(),
        body('type').isString(),
        body('parentId').isString().optional({ nullable: true }),
        body("commonName").isArray(),
        body("commonName.*").isString().withMessage("Chaque élément de commonName doit être une chaîne"),
    ],
    getTaxonById: [
        param("id").isString().withMessage("ID du taxon obligatoire"),
    ],
};


export default adminTaxonsRequirement;
