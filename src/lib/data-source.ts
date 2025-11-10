import "reflect-metadata";
import { DataSource } from "typeorm";
import { Questions } from "../entity/questions.entity";
import { Solutions } from "../entity/solutions.entity";
import { Schedule } from "../entity/schedule.entity";

export const AppDataSource = new DataSource({
  type: "mariadb",
  host: "localhost",
  port: 3307,
  username: "root",
  password: "root",
  database: "testdb",
  synchronize: false,
  logging: true,
  entities: [Questions, Solutions, Schedule],
});
