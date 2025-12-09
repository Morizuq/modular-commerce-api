import { PrismaClient } from "@prisma/client";

export class ContactRepository {
  constructor(private prisma: PrismaClient) { }

  async createContactMessage(data: {
    name: string;
    email: string;
    message: string;
  }) {
    return this.prisma.contactMessage.create({ data });
  }
}
