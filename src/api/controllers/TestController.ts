import { NextFunction, Request, Response } from 'express';
import RoleService from '../services/RoleService';
import { CreateRoleType } from '../types/role';

class TestController {
    async printTest(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            res.status(200).send("ratio");
        } catch (error) {
            next(error);
        }
    }
}

export default new TestController();
