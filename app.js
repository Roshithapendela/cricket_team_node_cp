const express = require("express");
const sqlite3 = require("sqlite3");
const { open } = require("sqlite");
const path = require("path");
const app = express();
app.use(express.json());
const dbPath = path.join(__dirname, "cricketTeam.db");
let db = null;
const initializeServerAndDatabase = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });
    app.listen(3000, () => {
      console.log("Server is Running");
    });
  } catch (e) {
    console.log(e);
    process.exit(1);
  }
};
//API 1 :
app.get("/players/", async (request, response) => {
  const getPlayersQuery = `SELECT * FROM cricket_team;`;
  const getPlayersList = await db.all(getPlayersQuery);
  response.send(getPlayersList);
});

//API 2 :
app.post("/players/", async (request, response) => {
  const playerDetails = request.body;
  const { playerName, jerseyNumber, Role } = playerDetails;
  const addPlayerQuery = `INSERT INTO cricket_team (player_name,jersey_number,role) VALUES('${playerName}',${jerseyNumber},'${Role}');`;
  const resuult = await db.run(addPlayerQuery);
  const playerId = resuult.lastID;
  response.send("Player Added to Team");
});
//ApI-3:
app.get("/players/:playerId", async (request, response) => {
  const { playerId } = request.params;
  const getplayerQuery = `SELECT * FROM cricket_team WHERE player_id=${playerId};`;
  const resultt = await db.get(getplayerQuery);
  response.send(resultt);
});

//API-4:
app.put("/players/:playerId/", async (request, response) => {
  const { playerId } = request.params;
  const playerDetails = request.body;
  const { playerName, jerseyNumber, Role } = playerDetails;
  const playerUpdateQuery = `UPDATE cricket_team SET player_name='${playerName}',jersey_number=${jerseyNumber},role='${Role}' where player_id=${playerId};`;
  const resutt = await db.run(playerUpdateQuery);
  response.send("Player Details Updated");
});

//API-5 :
app.delete("/players/:playerId/", async (request, response) => {
  const { playerId } = request.params;
  const deleteQuery = `DELETE FROM cricket_team WHERE player_id = ${playerId};`;
  const rrrr = await db.run(deleteQuery);
  response.send("Player Removed");
});

initializeServerAndDatabase();
module.exports = app;
