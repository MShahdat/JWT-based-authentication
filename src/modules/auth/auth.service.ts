import { pool } from "../../db"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import config from "../../config/env"



const loginUserFromDB = async (payload: any) => {

  try {
    const { email, password } = payload

    const isUser = await pool.query(`
      SELECT * FROM users WHERE email = $1
      `, [email])
    // console.log(isUser.rows[0])

    if (isUser.rows.length === 0) {
      throw new Error("Invalid Credential!")
    }

    const pass = isUser.rows[0].password
    const isMatch = await bcrypt.compare(password, pass)
    // console.log(isMatch)

    if (!isMatch) {
      throw new Error("Invalid Credential!")
    }

    
    //! Genereate JWT token
    const {id, name, is_active} = isUser.rows[0]
    const jwtPayload = {
      id, 
      name, 
      email, 
      is_active
    }

    console.log(jwtPayload)

    const accessToken = jwt.sign(jwtPayload, config.jwtSecret, {expiresIn: "3d"})

    return {accessToken}

  } 
  catch (error: any) {
    throw new Error("Invalid Credential!")
  }

}



export const authService = {
  loginUserFromDB,
}