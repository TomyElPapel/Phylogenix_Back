import { Router } from 'express';
import { Validate, Requirements } from '../../middlewares/validator';
import TaxonController from '../../controllers/TaxonController';

const taxonRouter: Router = Router();

taxonRouter
  .route("/ancestors/:id")
  .get(
    Validate(Requirements.getAllAncestors),
    TaxonController.getAllAncestors
  );

taxonRouter
  .route("/ancestors/common/:id1/:id2")
  .get(
    TaxonController.getCommonAncestors
  );

taxonRouter
.route("/longestDistance/:id")
  .get(
    TaxonController.getLongestDistance
  );


taxonRouter.route("/search/:search")
.get(
    TaxonController.search
)
export default taxonRouter;

