import express from "express";
import LivroController from "./livrosRoutes.js";

const routes = (app) => {
    app.route("/").get((req, res) => res.status(200).send("Curso de Node.js - Express e MongoDB"));
    app.use(express.json(), LivroController)
};

export default routes;