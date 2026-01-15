import { NextFunction, Request, Response } from 'express';
import TaxonService from '../services/TaxonService';
import { CreateTaxonType } from '../types/taxon';

class TaxonController {
    async getAllAncestors(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const id: string = req.params.id;
            const ancestors = await TaxonService.getAllAncestors(id);
            res.status(200).send(ancestors);
        } catch (error) {
            next(error);
        }
    }

    async getCommonAncestors(
    req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const id1: string = req.params.id1;
            const id2: string = req.params.id2;
            const tree = await TaxonService.getCommonAncestorsTree(id1, id2);
            res.status(200).send(tree);
        } catch (error) {
            next(error);
        }
    }

    async getLongestDistance(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const id: string = req.params.id;
            const distance = await TaxonService.getLongestDistance(id);
            res.status(200).send(distance);
        } catch (error) {
            next(error);
        }
    }

    async search(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const search: string = req.params.search;
            const searchTerms = search.split("+").map(term => term.trim()).filter(Boolean);
            const searchString = searchTerms.join(" ");
            const result = await TaxonService.search(searchString);
            res.status(200).send(result);
        } catch (error) {
            next(error);
        }
    }
}

export default new TaxonController();
