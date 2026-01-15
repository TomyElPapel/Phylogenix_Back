export type CreateTaxonType = {
    id: string
    name: string;
    parentId?: string;
    commonName: string[];
    type: string;
};
