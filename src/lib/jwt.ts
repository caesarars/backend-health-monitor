import jwt from "jsonwebtoken";
import { env } from "./env";

export type JwtPayload = {sub: string,  role: 'nurse' | 'admin'};
export function signToken(p: JwtPayload) {
    return jwt.sign(p, env.JWT_SECRET, {expiresIn: "2h"})
}
export function verifyToken(token: string) {
    return jwt.verify(token, env.JWT_SECRET) as JwtPayload;
}
