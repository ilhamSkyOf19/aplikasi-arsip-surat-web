import { Router } from "express";
import authMiddleware from "../middlewares/auth.middleware";
import { InformationController } from "../controllers/information.controller";

const informationRoute: Router = Router();

// auth
informationRoute.use(authMiddleware);

// create
informationRoute.get("/read-total", InformationController.totalSurat);

// export
export default informationRoute;
