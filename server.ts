/* eslint-disable nullstack/prettier */
import Nullstack, { NullstackServerContext } from "nullstack";

import * as mysql from "mysql2/promise";

import Application from "./src/Application";

const context = Nullstack.start(Application) as NullstackServerContext;

context.start = async function start() {
  // https://nullstack.app/application-startup

  const databaseClient = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "devs@works",
  });

  await databaseClient.query(`CREATE DATABASE IF NOT EXISTS ecommerce`);
  await databaseClient.query(`USE ecommerce`);
  await databaseClient.query(`CREATE TABLE IF NOT EXISTS products(
    id INT NOT NULL AUTO_INCREMENT,
    name VARCHAR(254),
    price DECIMAL(10,2),
    PRIMARY KEY (id)
    )`);

  context.database = databaseClient;
};

export default context;
