import { pool } from "../../db"
import bcrypt from 'bcrypt'



const createUserIntoDB = async (payload: any) => {

  const { password } = payload

  const hashPass = await bcrypt.hash(password, 11)
  // console.log("hash pass", hashPass)

  payload.password = hashPass;

  const keys = Object.keys(payload)
  const values = Object.values(payload)

  const cols = keys.join(", ")


  const placeholder = keys.map((_, idx) => `$${idx + 1}`).join(", ")
  // console.log(placeholder)
  const result = await pool.query(`
        INSERT INTO users (${cols})
        VALUES (${placeholder})
        RETURNING * 
      `, values)

  // console.log(result)
  delete result.rows[0].password
  return result
}



const getAllUsersFromDB = async () => {
  const result = await pool.query(`
        SELECT * FROM users
      `)
  // console.log(result)

  result.rows.map(i => delete i.password)
  return result
}



const getUserFromDB = async (id: string) => {
  const result = await pool.query(`
      SELECT * FROM users
      WHERE id = $1
    `, [id])

  delete result.rows[0].password
  return result
}



const updateUserIntoDB = async (payload: any, id: string) => {
  let keys = Object.keys(payload)
  let values = Object.values(payload)

  values.push(id)

  const placeholder = keys.map((key, idx) => `${key} = ($${idx + 1})`).join(", ")

  const result = await pool.query(`
        UPDATE users 
        SET
        ${placeholder},
        update_at = NOW()
        WHERE id = $${values.length}
        RETURNING *
      `, values)

  delete result.rows[0].password
  return result
}


const deleteUserFromDB = async (id: string) => {
  const result = await pool.query(`
      DELETE from users 
      WHERE id = $1
    `, [id])

  delete result.rows[0].password
  return result
}

export const userService = {
  createUserIntoDB,
  getAllUsersFromDB,
  getUserFromDB,
  updateUserIntoDB,
  deleteUserFromDB,
}