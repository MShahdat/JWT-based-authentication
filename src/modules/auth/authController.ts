import type { Request, Response } from "express";
import { errorResponse, successResponse } from "../../utility/sendReequest";
import { authService } from "./auth.service";


const loginUser = async (req: Request, res: Response) => {

  try {
    const result = await authService.loginUserFromDB(req.body)
    return successResponse(res, "successfully", result)
    
  } catch (error: any) {
    return errorResponse(res, error.message, error)
  }

}



export const authController = {
  loginUser,
}