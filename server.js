import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
app.use(cors());

const API_KEY = "fc6a8b25abf3ccb0e1cb787e41704bdb";

// ✈️ vuelos
app.get("/flights", async (req, res) => {
  const { code } = req.query;

  try {
    const response = await axios.get(
      `http://api.aviationstack.com/v1/flights?access_key=${API_KEY}&flight_iata=${code}`
    );

    res.json(response.data);
  } catch {
    res.status(500).json({ error: "error" });
  }
});

// 🗺️ radar
app.get("/radar", async (req, res) => {
  try {
    const response = await axios.get(
      "https://opensky-network.org/api/states/all"
    );

    res.json(response.data);
  } catch {
    res.status(500).json({ error: "error" });
  }
});

app.listen(3000, () => console.log("OK"));
