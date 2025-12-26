import { useState } from "react";
import { Eye, EyeOff, RotateCcw } from "lucide-react";

interface GameScreenProps {
  players: string[];
  impostor: string;
  word: string;
  startingPlayer: string;
  onRestart: () => void;
}

export function GameScreen({
  players,
  impostor,
  word,
  startingPlayer,
  onRestart,
}: GameScreenProps) {
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [isCardRevealed, setIsCardRevealed] = useState(false);
  const [allPlayersViewed, setAllPlayersViewed] = useState(false);

  const currentPlayer = players[currentPlayerIndex];
  const isCurrentPlayerImpostor = currentPlayer === impostor;

  const nextPlayer = () => {
    setIsCardRevealed(false);
    if (currentPlayerIndex < players.length - 1) {
      setCurrentPlayerIndex(currentPlayerIndex + 1);
    } else {
      setAllPlayersViewed(true);
    }
  };

  if (allPlayersViewed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-lg">
          <div className="text-center mb-8">
            <h1 className="text-gray-900 mb-4">¡Todos vieron sus cartas!</h1>
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 mb-6">
              <p className="text-gray-700 mb-2">Arranca el juego:</p>
              <h2 className="text-purple-900">{startingPlayer}</h2>
            </div>
            <p className="text-gray-600">
              Descubran quién es el impostor preguntándose entre ustedes
            </p>
          </div>

          <button
            onClick={onRestart}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all flex items-center justify-center gap-2 shadow-lg"
          >
            <RotateCcw className="w-5 h-5" />
            Nueva partida
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-lg">
        <div className="text-center mb-6">
          <h2 className="text-gray-800 mb-2">
            Jugador {currentPlayerIndex + 1} de {players.length}
          </h2>
          <h1 className="text-gray-900">{currentPlayer}</h1>
        </div>

        <div className="mb-8">
          {!isCardRevealed ? (
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-12 text-center min-h-64 flex flex-col items-center justify-center">
              <EyeOff className="w-16 h-16 text-gray-600 mb-4" />
              <p className="text-gray-400 mb-6">
                Asegúrate de que nadie más esté mirando
              </p>
              <button
                onClick={() => setIsCardRevealed(true)}
                className="px-8 py-4 bg-white text-gray-900 rounded-xl hover:bg-gray-100 transition-colors flex items-center gap-2"
              >
                <Eye className="w-5 h-5" />
                Ver mi carta
              </button>
            </div>
          ) : (
            <div
              className={`rounded-2xl p-12 text-center min-h-64 flex flex-col items-center justify-center ${
                isCurrentPlayerImpostor
                  ? "bg-gradient-to-br from-red-600 to-red-800"
                  : "bg-gradient-to-br from-green-600 to-emerald-700"
              }`}
            >
              <div className="text-white mb-4 opacity-90">
                {isCurrentPlayerImpostor ? "Eres el" : "Tu palabra es:"}
              </div>
              <h1 className="text-white mb-6">
                {isCurrentPlayerImpostor ? "IMPOSTOR" : word}
              </h1>
              <p className="text-white opacity-80">
                {isCurrentPlayerImpostor
                  ? "Intenta descubrir cuál es la palabra sin que te descubran"
                  : "Describe esta persona sin ser demasiado obvio"}
              </p>
            </div>
          )}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onRestart}
            className="px-6 py-3 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 transition-colors flex items-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Reiniciar
          </button>
          <button
            onClick={nextPlayer}
            disabled={!isCardRevealed}
            className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentPlayerIndex < players.length - 1
              ? "Siguiente jugador"
              : "Comenzar juego"}
          </button>
        </div>

        <div className="mt-6 flex gap-2 justify-center">
          {players.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentPlayerIndex
                  ? "w-8 bg-purple-600"
                  : index < currentPlayerIndex
                  ? "w-2 bg-purple-400"
                  : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}