import { NextFunction, Request, Response } from 'express';
import AdminTaxonService from '../services/AdminTaxonService';
import { CreateTaxonType } from '../types/taxon';

class AdminController {
    async createTaxon(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const payload: CreateTaxonType = req.body;
            const taxon = await AdminTaxonService.createTaxon(payload);
            res.status(200).send(taxon);
        } catch (error) {
            next(error);
        }
    }

    async getById(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const id: string = req.params.id;
            const taxon = await AdminTaxonService.getTaxon(id);
            res.status(200).send(taxon);
        } catch (error) {
            next(error);
        }
    }

    async getRandomGenusOrSpecies(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const taxon = await AdminTaxonService.getRandomGenusOrSpecies();
            res.status(200).send(taxon);
        } catch (error) {
            next(error);
        }
    }
}

export default new AdminController();
