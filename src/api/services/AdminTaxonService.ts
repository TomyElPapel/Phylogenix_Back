import TaxonRepository from '../repositories/TaxonRepository';
import { TaxonFlatOutput, TaxonInput } from '../models/Taxon';
import { stdin } from 'process';

interface IAdminTaxonService {
    createTaxon(payload: TaxonInput): Promise<TaxonFlatOutput>;
    getTaxon(id: string): Promise<TaxonFlatOutput | null>;
    getRandomGenusOrSpecies(): Promise<TaxonFlatOutput>;
}

class AdminTaxonService implements IAdminTaxonService {
    getRandomGenusOrSpecies(): Promise<TaxonFlatOutput> {
        return TaxonRepository.findRandomGenusOrSpecies();
    }
    createTaxon(payload: TaxonInput): Promise<TaxonFlatOutput> {
        return TaxonRepository.createTaxon(payload);
    }
    getTaxon(id: string): Promise<TaxonFlatOutput | null> {
        return TaxonRepository.getTaxonById(id);
    }
}

export default new AdminTaxonService();
