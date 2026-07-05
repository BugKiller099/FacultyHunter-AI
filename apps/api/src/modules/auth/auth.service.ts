import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import repository from "./auth.repository.js";

import { AppError } from "../../shared/errors/AppError.js";

class AuthService {

    async register(name: string, email: string, password: string) {
        

        const existingUser =
            await repository.findUserByEmail(email);

        if (existingUser) {
            throw new AppError("Email already registered", 409);
        }

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const user =
            await repository.createUser({

                name,

                email,

                password: hashedPassword

            });

        const token = jwt.sign(
            {
                userId: user.id
            },
            process.env.JWT_SECRET!,
            {
                expiresIn: "7d"
            }
        );

        return {

            token,

            user

        };

    }

}

export default new AuthService();
