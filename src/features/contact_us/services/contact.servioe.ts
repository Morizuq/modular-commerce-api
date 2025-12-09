import { unifiedResponse } from "uni-response";
import { MailService } from "../../../features/user/services/mail.services";
import { ContactRepository } from "../repositories/contact.repository";

export class ContactService {
    constructor(private contactRepository: ContactRepository,
        private mailService: MailService) { }

    async sendContactMessage(name: string, email: string, message: string) {

        if (!name || !email || !message) {
            return unifiedResponse(false, "All fields are required");
        }

        await this.contactRepository.createContactMessage({ name, email, message });


        await this.mailService.sendContactMail(name, email, message);
        return unifiedResponse(true, "Message sent successfully");
    }


}