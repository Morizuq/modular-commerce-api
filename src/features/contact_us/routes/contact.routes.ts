import Router from 'express';
import { ContactController } from '../controllers/contact.controller';
import { PrismaService } from '@/config/prisma.config';
import { ContactRepository } from '../repositories/contact.repository';
import { ContactService } from '../services/contact.servioe';
import { NodemailerService } from '../../../features/user/services/mail.services';
import { validateRequest } from '@/middleware/validation.middleware';
import { contactSchema } from '../schema/contact.schema';

const router = Router();
const prismaService = PrismaService.getInstance();
const prismaClient = prismaService.client;
const constantRepository = new ContactRepository(prismaClient);
const mailService = new NodemailerService();
const contactService = new ContactService(constantRepository,
    mailService);
const contactController = new ContactController(contactService);

router.post('/contact', validateRequest(contactSchema),
    contactController.sendMessage);

export default router;