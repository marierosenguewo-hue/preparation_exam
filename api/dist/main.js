"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
console.log("bjr");
const better_sqlite3_1 = __importDefault(require("better-sqlite3"));
const db = (0, better_sqlite3_1.default)("../database/db.sqlite");
const query = db.prepare("CREATE TABLE IF NOT EXISTS Users ( login TEXT NOT NULL, password TEXT NOT NULL , PRIMARY KEY(`login`))");
const result = query.run();
const query1 = db.prepare("CREATE TABLE IF NOT EXISTS Horaire ( id INTEGER PRIMARY KEY AUTOINCREMENT, login TEXT NOT NULL, h_départ TEXT, h_arrivé TEXT, FOREIGN KEY(login) REFERENCES Users(login))");
const result1 = query1.run();
console.log("base de donnée crée !");
db.close();
//nb: la clé primare de la table ayant la plus gde cardinalité migre vers celle ayant la plus pétite cardinalité
