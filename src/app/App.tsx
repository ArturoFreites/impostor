import { useState } from "react";
import { SetupScreen } from "./components/SetupScreen";
import { GameScreen } from "./components/GameScreen";

type GamePhase = "setup" | "playing";

const PALABRAS_PERSONAS_DEL_PUEBLO = [
  "Celina Girard",
  "Martina Amadeo",
  "Franco Rosatti",
  "Laila Bioca",
  "Amadeo Cavenaghi",
  "Cuelli",
  "Lechu",
  "Kagawa",
  "Valentina Funes",
  "Paulina Camerotto",
  "La Pina",
  "Karin",
  "Lautaro Olmos",
  "Terito",
  "Bautista",
  "Dalmiro",
  "Caterina",
  "Agustina Echeverria",
  "Celina Mellera",
  "Aylen Anderson",
  "Martin Acha",
  "Caito",
  "Carolina Busquest",
  "Paka",
  "Franco Videgain",
  "Brigatti",
  "Ariel Vargas",
  "Sharon Cialceta",
  "Elias Pages",
];

export default function App() {
  const [gamePhase, setGamePhase] = useState<GamePhase>("setup");
  const [players, setPlayers] = useState<string[]>([]);
  const [savedPlayers, setSavedPlayers] = useState<string[]>([]);
  const [impostor, setImpostor] = useState("");
  const [selectedWord, setSelectedWord] = useState("");
  const [startingPlayer, setStartingPlayer] = useState("");

  const startGame = (playerList: string[]) => {
    // Guardar jugadores para futuras partidas
    setSavedPlayers(playerList);
    
    // Seleccionar impostor aleatorio
    const randomImpostorIndex = Math.floor(Math.random() * playerList.length);
    const selectedImpostor = playerList[randomImpostorIndex];

    // Seleccionar palabra aleatoria
    const randomWordIndex = Math.floor(
      Math.random() * PALABRAS_PERSONAS_DEL_PUEBLO.length
    );
    const word = PALABRAS_PERSONAS_DEL_PUEBLO[randomWordIndex];

    // Seleccionar jugador que arranca
    const randomStartIndex = Math.floor(Math.random() * playerList.length);
    const firstPlayer = playerList[randomStartIndex];

    setPlayers(playerList);
    setImpostor(selectedImpostor);
    setSelectedWord(word);
    setStartingPlayer(firstPlayer);
    setGamePhase("playing");
  };

  const restartGame = () => {
    setGamePhase("setup");
    setPlayers([]);
    setImpostor("");
    setSelectedWord("");
    setStartingPlayer("");
  };

  return (
    <div className="size-full">
      {gamePhase === "setup" && <SetupScreen onStartGame={startGame} savedPlayers={savedPlayers} />}
      {gamePhase === "playing" && (
        <GameScreen
          players={players}
          impostor={impostor}
          word={selectedWord}
          startingPlayer={startingPlayer}
          onRestart={restartGame}
        />
      )}
    </div>
  );
}