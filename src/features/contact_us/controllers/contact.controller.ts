import { ContactService } from "../services/contact.servioe";
import { Request, Response, NextFunction } from "express";

export class ContactController {
    constructor(private contactService: ContactService) { }

    sendMessage = async (req: Request<{}, {},
        {
            name: string;
            email: string;
            message: string
        }>, res: Response, next: NextFunction) => {
        try {
            const { name, email, message } = req.body;
            const response = await this.contactService.sendContactMessage(name, email, message);
            res.json(response.success ?
                res.status(200).json(response)
                : res.status(400).json(response));
        } catch (error) {
            next(error);
        }
    }



}