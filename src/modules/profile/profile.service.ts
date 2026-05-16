import { pool } from "../../db"


const createProfileIntoDB = async (payload: any) => {

  const keys = Object.keys(payload)
  const values = Object.values(payload)

  const {user_id} = payload

  const isUser = await pool.query(`
    SELECT * FROM users WHERE id = $1
  `, [user_id])

  console.log(isUser.rows)

  if(isUser.rows.length === 0){
    // console.log('user not found!')
    throw new Error("user not found")
  }
  const cols = keys.join(", ")
  const placeholder = keys.map((_, idx) => `$${idx + 1}`).join(", ")
  console.log(cols, placeholder)

  const result = await pool.query(`
    INSERT INTO profiles (${cols})
    VALUES (${placeholder})
    RETURNING *
  `, values)

  return result
}



export const profileService = {
  createProfileIntoDB,
}