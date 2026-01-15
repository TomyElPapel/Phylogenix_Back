import TaxonRepository from '../repositories/TaxonRepository';
import { TaxonCommonAncestorsDistance, TaxonFlatOutput, TaxonInput, TaxonLongestDistance } from '../models/Taxon';

interface ITaxonService {
    getAllAncestors(id: string): Promise<string[]>;
    getCommonAncestorsTree(id1: string, id2: string): Promise<TaxonCommonAncestorsDistance | null>;
    getLongestDistance(id: string): Promise<TaxonLongestDistance>;
    search(search: string): Promise<TaxonFlatOutput[]>;
}

class TaxonService implements ITaxonService {
    search(search: string): Promise<TaxonFlatOutput[]> {
        return TaxonRepository.search(search);
    }
    getCommonAncestorsTree(id1: string, id2: string): Promise<TaxonCommonAncestorsDistance | null> {
        return TaxonRepository.getCommonAncestorTreeWithDistance(id1, id2);
    }
    getAllAncestors(id: string): Promise<string[]> {
        return TaxonRepository.getAllAncestors(id);
    }

    getLongestDistance(id: string): Promise<TaxonLongestDistance> {
        return TaxonRepository.getLongestDistance(id);
    }
}

export default new TaxonService();
