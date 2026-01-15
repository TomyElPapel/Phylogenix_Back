import {
  Model,
  DataTypes,
  Optional,
  HasManyGetAssociationsMixin,
  BelongsToGetAssociationMixin,
} from "sequelize";
import { db } from "../../database/config";

interface TaxonAttributes {
  id: string;
  name: string;
  commonName: string[];
  parentId?: string | null;
  type: string;
}

export type TaxonInput = Optional<TaxonAttributes, "parentId">;

export type TaxonFlatOutput = Required<TaxonAttributes>;

export type TaxonTree = {
  id: string;
  name: string;
  commonName: string[];
  type: string;
  children: TaxonTree[];
};

export type TaxonCommonAncestorsDistance = {
    distance: number;
    ratio: number;
    tree: TaxonTree;
}

export type TaxonLongestDistance = {
    distance: number;
}

class Taxon
  extends Model<TaxonAttributes, TaxonInput>
  implements TaxonAttributes
{
  public id!: string;
  public name!: string;
  public commonName!: string[];
  public parentId!: string | null;
  public type!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  public getParent!: BelongsToGetAssociationMixin<Taxon>;
  public getChildren!: HasManyGetAssociationsMixin<Taxon>;
}

Taxon.init(
  {
    id: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    commonName: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: false,
      defaultValue: [],
    },
    parentId: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    type: {
        type: DataTypes.STRING,
        allowNull: false
    }
  },
  {
    sequelize: db,
    tableName: "taxons",
    freezeTableName: true,
    timestamps: true,
    paranoid: true,
  }
);

Taxon.belongsTo(Taxon, {
  as: "parent",
  foreignKey: "parentId",
});

Taxon.hasMany(Taxon, {
  as: "children",
  foreignKey: "parentId",
});

export default Taxon;
