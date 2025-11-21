import {
  type ErrorRequestHandler,
  type Express,
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { connectDB } from "./Database/index.js";
import authRouter from "./Modules/Auth/auth_controller.js";
import postRouter from "./Modules/Post/post_controller.js";
import commentRouter from "./Modules/Comment/comment_controller.js";
import userRouter from "./Modules/User/user.controller.js";
import { Conflict, verify_token, type AppError } from "./Utilities/index.js";
import { createHandler } from "graphql-http/lib/use/express";
import { appSchema } from "./app_schema.js";
import { authenticateGraphQL } from "./Middleware/auth_gql_middleware.js";

export function bootstrap(app: Express, express: any) {
  connectDB();

  app.use(express.json());
  app.all(
    "/graphql",
    createHandler({
      schema: appSchema,
      context: async (req) => {
        const token = req.headers["access_token"];
        if (!token) throw new Conflict("No Token");
        const context = { token };

        await authenticateGraphQL(context); //
        return  context ;
      },
    })
  );
  // console.log(appSchema);

  app.use("/auth", authRouter);
  app.use("/post", postRouter);
  app.use("/comment", commentRouter);
  app.use("/user/", userRouter);

  app.use(((err: AppError, req, res, next) => {
    res.status(err.statusCode || 500).json({
      Error: err.message,
      ErrorDetials: err.errorDetails,
    });
  }) as ErrorRequestHandler);
}
