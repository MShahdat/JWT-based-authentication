import { Router } from "express";
import { userController } from "./user.controller";


const router = Router()

//& CREATE USER
router.post("/", userController.createUser)


//& GET ALL USERS
router.get('/', userController.getAllUsers)


//& GET SINGLE USER
router.get('/:id', userController.getUser)


//& PUT USER
router.put('/:id', userController.updateUser)


//& DELETE USER
router.delete('/:id', userController.deleteUser)




export const userRoute = router
