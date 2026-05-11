import Database from "better-sqlite3";
import { DB_PATH } from "@shared/dbPath";

export const db = new Database(DB_PATH);
