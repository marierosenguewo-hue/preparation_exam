import Fastify from "fastify";
const fastify = Fastify();
import Sqlite3 from "better-sqlite3";

type User = {
    login: string,
    password: string,

}

/*console.log("bjr");
import Sqlite3 from "better-sqlite3";
const db = Sqlite3("../database/db.sqlite");
const query = db.prepare("CREATE TABLE IF NOT EXISTS Users ( login TEXT NOT NULL, password TEXT NOT NULL , PRIMARY KEY(`login`))");
const result = query.run()
const query1 = db.prepare("CREATE TABLE IF NOT EXISTS Horaire ( id INTEGER PRIMARY KEY AUTOINCREMENT, login TEXT NOT NULL, h_départ TEXT, h_arrivé TEXT, FOREIGN KEY(login) REFERENCES Users(login))");
const result1= query1.run()
console.log("base de donnée crée !");
db.close();*/
//nb: la clé primare de la table ayant la plus gde cardinalité migre vers celle ayant la plus pétite cardinalité
fastify.post("/user", (request, reply) => {
    const db = Sqlite3("../database/db.sqlite");
    const { login, password } = request.body as User;
    const query = db.prepare("INSERT into `user` (login, password) values (?, ?) ");
    const results = query.run(login, password);
    
    if (results.changes)
    {
       reply.code(204).send(" OK : account created ");
    }
    
});


fastify.listen({port : 8080});
