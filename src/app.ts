
import express, { type Application, type Request, type Response } from "express";
import config from "./config/env";
import { userRoute } from "./modules/user/user.route";
import { profileRoute } from "./modules/profile/profile.route";
import { authRouter } from "./modules/auth/auth.route";

const app: Application = express()
const port = config.port;

app.use(express.json()) // json format
app.use(express.text()) // json format
app.use(express.urlencoded({ extended: true })) // encoded



//& GET ROOT
app.get('/', (req: Request, res: Response) => {
  // res.send('Hello World!')
  // console.log(req)

  const response = {
    success: true,
    message: "Welcome to Express.js",
    author: "Shahdat Hossain" 
  }

  res.status(200).json(response)

})



app.use('/api/users', userRoute)
app.use('/api/profile', profileRoute)
app.use('/auth', authRouter)





export default app