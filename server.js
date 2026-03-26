
import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
app.use(cors());

const API_KEY = "fc6a8b25abf3ccb0e1cb787e41704bdb";

// ✈️ VUELOS
app.get("/flights", async (req, res) => {
  const { code } = req.query;

  try {
    const response = await axios.get(
      `http://api.aviationstack.com/v1/flights?access_key=${API_KEY}&flight_iata=${code}`
    );

    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "Error vuelos" });
  }
});

// 🗺️ RADAR
app.get("/radar", async (req, res) => {
  try {
    const response = await axios.get(
      "https://opensky-network.org/api/states/all"
    );

    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "Error radar" });
  }
});

// 🔥 ESTO ES LO QUE FALTABA (MUY IMPORTANTE)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Servidor funcionando en puerto " + PORT);
});

