import type { Request, Response } from "express"
import { errorResponse, notFoundResponse, notModifyResponse, successResponse } from "../../utility/sendReequest"
import { userService } from "./user.service"



//& CREATE USERS
const createUser = async (req: Request, res: Response) => {
    // console.log(req.body)
    try {
      const body = req.body
      const result = await userService.createUserIntoDB(body);
      // console.log(result)

      return successResponse(res, 'Users created successfully', result.rows[0])
    } catch (error: any) {
      return errorResponse(res, error.message, error)
    }
}


//& GET ALL USERS
const getAllUsers = async (req: Request, res: Response) => {
  try {

    const result = await userService.getAllUsersFromDB();
    if (result.rows.length === 0) {
      return notFoundResponse(res)
    }
    return successResponse(res, 'users retrive successfully!', result.rows)
  }

  catch (error: any) {
    // console.log(error)
    return errorResponse(res, error.message, error)
  }
}


//& GET SINGLE USER
const getUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    // console.log(id)

    const result = await userService.getUserFromDB(id as string)

    // console.log(result)
    if (!result.rows[0]) {
      return notFoundResponse(res)
    }
    return successResponse(res, "user retrive successfully!", result.rows[0])

  } catch (error: any) {
    return errorResponse(res, error.message, error)
  }
}


//& UPDATE USER
const updateUser = async (req: Request, res: Response) => {
  try {

    const { id } = req.params
    const body = {...req.body}

    if(body.email){
      return notModifyResponse(res, 'asd')
    }

    const result = await userService.updateUserIntoDB(body, id as string)

    if(result.rows[0].length === 0){
      return notFoundResponse(res)
    }
    return successResponse(res, 'users updated successfully!', result.rows[0])

  } catch (error: any) {
    return errorResponse(res, error.message, error)
  }
}


//& DELETE USER
const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params

    const result = await userService.deleteUserFromDB(id as string)

    if (result.rowCount === 0) {
      return notFoundResponse(res)
    }
    return successResponse(res, "user deleted successfully!", result.rows[0])
  }

  catch (error: any) {
    return errorResponse(res, error.message, error)
  }
}


export const userController = {
  createUser,
  getAllUsers,
  getUser,
  updateUser,
  deleteUser,
}