"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
function getEnv(name, fallback) {
    const value = process.env[name] ?? fallback;
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
}
function getPort(name, fallback) {
    const raw = process.env[name];
    if (!raw) {
        return fallback;
    }
    const parsed = Number(raw);
    if (!Number.isInteger(parsed) || parsed <= 0 || parsed > 65535) {
        throw new Error(`Invalid port in ${name}: ${raw}`);
    }
    return parsed;
}
function getAllowedOrigins(name) {
    const raw = process.env[name];
    if (!raw) {
        return [];
    }
    return raw
        .split(",")
        .map((origin) => origin.trim())
        .filter((origin) => origin.length > 0);
}
exports.env = {
    port: getPort("PORT", 3000),
    databaseUrl: getEnv("DATABASE_URL"),
    allowedOrigins: getAllowedOrigins("ALLOWED_ORIGINS")
};
