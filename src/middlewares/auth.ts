import { NextFunction, Request, Response } from "express";
import { verifyToken } from "../lib/jwt";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
    const h = req.header("authorization") || "";
    const token = h.startsWith("Bearer ") ? h.slice(7) : "";
    try {
        (req as any).user = verifyToken(token); next();
    } catch {
        return res.status(401).json({error: "UNAUTHORIZED"});
    }
}