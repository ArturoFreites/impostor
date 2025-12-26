import { useState } from "react";
import { UserPlus, Trash2, Play, Edit2 } from "lucide-react";

interface SetupScreenProps {
  onStartGame: (players: string[]) => void;
  savedPlayers?: string[];
}

export function SetupScreen({ onStartGame, savedPlayers = [] }: SetupScreenProps) {
  const [players, setPlayers] = useState<string[]>(savedPlayers);
  const [newPlayerName, setNewPlayerName] = useState("");
  const [isEditing, setIsEditing] = useState(savedPlayers.length === 0);

  const addPlayer = () => {
    if (newPlayerName.trim() && !players.includes(newPlayerName.trim())) {
      setPlayers([...players, newPlayerName.trim()]);
      setNewPlayerName("");
    }
  };

  const removePlayer = (index: number) => {
    setPlayers(players.filter((_, i) => i !== index));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      addPlayer();
    }
  };

  // Si hay jugadores guardados y no estamos editando, mostrar pantalla de inicio rápido
  if (players.length >= 3 && !isEditing) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
          <h1 className="text-center mb-2 text-gray-800">Juego del Impostor</h1>
          <p className="text-center text-gray-600 mb-8">
            Personas del Pueblo
          </p>

          <div className="bg-gray-50 rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-800">Jugadores ({players.length})</h3>
              <button
                onClick={() => setIsEditing(true)}
                className="text-purple-600 hover:text-purple-700 transition-colors flex items-center gap-1"
              >
                <Edit2 className="w-4 h-4" />
                Editar
              </button>
            </div>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {players.map((player, index) => (
                <div
                  key={index}
                  className="bg-white px-4 py-2 rounded-xl text-gray-800"
                >
                  {player}
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onStartGame(players)}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all flex items-center justify-center gap-2 shadow-lg"
          >
            <Play className="w-5 h-5" />
            Iniciar Nueva Partida
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-center mb-2 text-gray-800">Juego del Impostor</h1>
        <p className="text-center text-gray-600 mb-8">
          Personas del Pueblo
        </p>

        <div className="space-y-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={newPlayerName}
              onChange={(e) => setNewPlayerName(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Nombre del jugador"
              className="flex-1 px-4 py-3 bg-gray-100 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              onClick={addPlayer}
              className="px-4 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors"
            >
              <UserPlus className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-2 max-h-80 overflow-y-auto">
            {players.map((player, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-gray-50 px-4 py-3 rounded-xl"
              >
                <span className="text-gray-800">{player}</span>
                <button
                  onClick={() => removePlayer(index)}
                  className="text-red-500 hover:text-red-700 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>

          {players.length === 0 && (
            <div className="text-center text-gray-500 py-8">
              Agrega jugadores para comenzar
            </div>
          )}

          {players.length > 0 && players.length < 3 && (
            <div className="text-center text-orange-600 py-2">
              Necesitas al menos 3 jugadores
            </div>
          )}

          {players.length >= 3 && (
            <button
              onClick={() => {
                setIsEditing(false);
                onStartGame(players);
              }}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <Play className="w-5 h-5" />
              Iniciar Juego ({players.length} jugadores)
            </button>
          )}
        </div>
      </div>
    </div>
  );
}