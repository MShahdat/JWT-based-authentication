import type { Request, Response } from "express";
import { profileService } from "./profile.service";
import { errorResponse, successResponse } from "../../utility/sendReequest";


const createProfile = async (req: Request, res: Response) => {
  
  try {
    const body = req.body
  
  const result = await profileService.createProfileIntoDB(body)
  console.log(result?.rows[0])

  return successResponse(res, 'User profile create successfully!', result?.rows[0])

  } catch (error: any) {
    return errorResponse(res, error.message, error)
  }
}



export const profileController = {
  createProfile,
}