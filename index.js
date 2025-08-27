import axios from 'axios';
import express from 'express';
import bodyParser from 'body-parser';
//import path from 'path';
//import { fileURLToPath } from 'url';

const app = express();
const port = 3000;
const API_URL = "https://restcountries.com/v3.1/name";

app.use(bodyParser.urlencoded({ extended: true }));
//const __filename = fileURLToPath(import.meta.url);
//const __dirname = path.dirname(__filename);

//app.set("view engine", "ejs");
//app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
  res.render("index.ejs", {route: "/"});
});

app.post("/search", async (req, res) => {
    try {
        const {country} = req.body;
        const response = await axios.get(API_URL + `/${country}?fullText=true`);
        const result = response.data[0];
        res.render("country.ejs", { 
          countryName: result?.name?.official || "N/A",
          commonName: result?.name?.common || "N/A",
          capital: result?.capital[0] || "N/A",
          symbolCurrency: result?.currencies ? Object.values(result.currencies)[0]?.symbol : "N/A",
          nameCurrency: result?.currencies ? Object.values(result.currencies)[0]?.name : "N/A",
          flagSvg: result?.flags?.svg || "",
          flagPng: result?.flags?.png || "",
          googleMaps: result?.maps?.googleMaps || "",
          streetMaps: result?.maps?.openStreepMaps || "",
          population: result?.population?.toLocaleString() || "N/A",
          continent: result?.continents?.[0] || "N/A",
          subregion: result?.subregion || "N/A",
          timeZones: result?.timezones || "N/A",
          demonyms: result?.demonyms?.eng?.f || "N/A",
          languages: result?.languages ? Object.values(result.languages) : "N/A",
          latlng: result?.latlng || [0,0],
          route: "/search"
        });
        console.log("Successful");
    } catch (error) {
        console.error("Failed to make request:", error.message);
    }
});

app.post("/submit", (req, res) => {
  res.render("index.ejs", {route : "/"});
});

app.get("/features", (req, res) => {
  res.render("features.ejs", {route: "/features"});
});

app.get("/contact", (req, res) => {
  res.render("contact.ejs", {route: "/contact"});
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
