import { Request, Response } from "express";

import service from "./auth.service.js";

export const register = async (
    req: Request,
    res: Response
) => {

    const {

        name,

        email,

        password

    } = req.body;

    const result =
        await service.register(

            name,

            email,

            password

        );

    res.status(201).json({

        success: true,

        data: result

    });

};