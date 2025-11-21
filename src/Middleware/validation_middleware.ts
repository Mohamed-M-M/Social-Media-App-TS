import type { NextFunction, Request, Response } from "express";
import type { ZodType } from "zod";
import { BadRequest } from "../Utilities/index.js";

export const validate = (schema: ZodType) => {
  return (req: Request, res: Response, next: NextFunction) => {
    let data = { ...req.body, ...req.params, ...req.query };
    const result = schema.safeParse(data);
    // console.log(result);

    if (result.success == false) {
      let errorMess = result.error.issues.map((issue) => ({
        path: issue.path[0] as string,
        message: issue.message,
      }));
      // console.log(errorMess);

      throw new BadRequest("Validation Error:", errorMess);
    }
    next();
  };
};