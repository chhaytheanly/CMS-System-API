import * as dotenv from 'dotenv';

dotenv.config();
export const JwtConstants = {
    secretKey: process.env.JWT_SECRET_KEY || 'secretKey',
    expireIn: process.env.JWT_EXPIRE_IN || '7d'

}