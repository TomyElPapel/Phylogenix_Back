import { Router } from 'express';
import { Validate, Requirements } from '../../middlewares/validator';
import AdminController from '../../controllers/AdminController';

const adminRouter: Router = Router();

adminRouter
    .route('/')
    .post(
        Validate(Requirements.createTaxons),
        AdminController.createTaxon
    )

adminRouter
  .route("/random")
  .get(
    AdminController.getRandomGenusOrSpecies
  );


adminRouter
  .route("/:id")
  .get(
    Validate(Requirements.getTaxonById),
    AdminController.getById
  );


export default adminRouter;

