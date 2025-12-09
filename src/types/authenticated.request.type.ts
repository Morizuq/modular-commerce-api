import { Request } from 'express';

interface AuthenticatedRequest<Params = {}, ResBody = {}, ReqBody = {}>
  extends Request<Params, ResBody, ReqBody> {
  userId?: string;
  role?: string;
  dealerId?: string;
}

export { AuthenticatedRequest };
