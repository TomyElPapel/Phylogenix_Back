import { Router } from 'express';
import AuthController from '../../controllers/AuthController';
import TestController from '../../controllers/TestController';
import { Validate, Requirements } from '../../middlewares/validator';

const mainRouter: Router = Router();

mainRouter
    .route('/login')
    .post(Validate(Requirements.login), AuthController.login);
mainRouter
    .route('/signup')
    .post(Validate(Requirements.signup), AuthController.signUp);
mainRouter
    .route("/test")
    .get(TestController.printTest);

export default mainRouter;
