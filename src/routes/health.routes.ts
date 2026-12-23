
import { Router } from "express";
import { AppDataSource } from "../config/database.config";

const router = Router();

async function periksaDatabase(
    _req: import("express").Request,
    res: import("express").Response,
) {
    try {
        await AppDataSource.query("SELECT 1");
        return res.status(200).json({
            status: "ok",
            database: "up",
            uptime: process.uptime(),
        });
    } catch {
        return res.status(503).json({
            status: "not_ready",
            database: "down",
        });
    }
}

/**
 * @openapi
 * /health:
 *   get:
 *     tags: [Sistem]
 *     summary: Cek server dan koneksi database
 *     security: []
 *     servers:
 *       - url: /api/v1
 *     responses:
 *       '200':
 *         description: Server dan database siap
 *       '503':
 *         description: Database tidak tersedia
 */
router.get("/health", periksaDatabase);

/**
 * @openapi
 * /health/ready:
 *   get:
 *     tags: [Sistem]
 *     summary: Cek kesiapan server dan database
 *     security: []
 *     servers:
 *       - url: /api/v1
 *     responses:
 *       '200':
 *         description: Server siap
 *       '503':
 *         description: Server belum siap
 */
router.get("/health/ready", periksaDatabase);

export default router;
