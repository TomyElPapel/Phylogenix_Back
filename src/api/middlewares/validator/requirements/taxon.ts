import { body, param } from 'express-validator';

const taxonsRequirement = {
    getAllAncestors: [
        param("id").isString().withMessage("ID du taxon obligatoire"),
    ],
};


export default taxonsRequirement;
