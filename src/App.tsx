/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Droplets, 
  Settings, 
  Info, 
  ArrowLeft, 
  Droplet, 
  WashingMachine, 
  Utensils, 
  ShowerHead, 
  Bath, 
  GlassWater, 
  Moon, 
  Car, 
  CloudRain,
  Trophy,
  CheckCircle2,
  TreePine,
  Home,
  Heart,
  Skull,
  RotateCcw,
  XCircle
} from 'lucide-react';
import { INITIAL_ROOMS } from './constants';
import { RoomId, Task, GameState } from './types';

const ICON_MAP: Record<string, any> = {
  Droplet,
  WashingMachine,
  Utensils,
  ShowerHead,
  Bath,
  GlassWater,
  Moon,
  Car,
  CloudRain
};

export default function App() {
  const [gameState, setGameState] = useState<GameState>({
    currentRoom: null,
    score: 0,
    completedTasks: [],
    showFact: null,
    activeQuiz: null,
    lives: 3,
    isGameOver: false
  });

  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [isGameFinished, setIsGameFinished] = useState(false);

  useEffect(() => {
    const totalTasks = rooms.reduce((acc, room) => acc + room.tasks.length, 0);
    if (gameState.completedTasks.length === totalTasks && totalTasks > 0) {
      setIsGameFinished(true);
    }
  }, [gameState.completedTasks, rooms]);

  const handleSelectRoom = (roomId: RoomId) => {
    setGameState(prev => ({ ...prev, currentRoom: roomId }));
  };

  const handleTaskComplete = (task: Task) => {
    if (gameState.completedTasks.includes(task.id)) return;

    if (task.question && task.options && task.correctAnswer !== undefined) {
      setGameState(prev => ({ ...prev, activeQuiz: task }));
    } else {
      completeTask(task);
    }
  };

  const completeTask = (task: Task) => {
    setGameState(prev => ({
      ...prev,
      score: prev.score + task.literSaving,
      completedTasks: [...prev.completedTasks, task.id],
      showFact: task.fact,
      activeQuiz: null
    }));

    setRooms(prevRooms => 
      prevRooms.map(room => ({
        ...room,
        tasks: room.tasks.map(t => t.id === task.id ? { ...t, isCompleted: true } : t)
      }))
    );
  };

  const handleAnswerSelection = (optionIndex: number) => {
    if (!gameState.activeQuiz) return;
    
    if (optionIndex === gameState.activeQuiz.correctAnswer) {
      completeTask(gameState.activeQuiz);
    } else {
      failTask(gameState.activeQuiz);
    }
  };

  const failTask = (task: Task) => {
    const newScore = Math.max(0, gameState.score - 10);
    const newLives = gameState.lives - 1;

    setGameState(prev => ({
      ...prev,
      score: newScore,
      lives: newLives,
      isGameOver: newLives <= 0,
      completedTasks: [...prev.completedTasks, task.id],
      activeQuiz: null,
      showFact: `Yanlış cevap! Bu görevi başaramadın ve 10 litre kaybettin. ${task.fact}`
    }));

    setRooms(prevRooms => 
      prevRooms.map(room => ({
        ...room,
        tasks: room.tasks.map(t => t.id === task.id ? { ...t, isCompleted: true, isFailed: true } : t)
      }))
    );
  };

  const closeFact = () => {
    setGameState(prev => ({ ...prev, showFact: null }));
  };

  const resetGame = () => {
    setGameState({
      currentRoom: null,
      score: 0,
      completedTasks: [],
      showFact: null,
      activeQuiz: null,
      lives: 3,
      isGameOver: false
    });
    setRooms(INITIAL_ROOMS);
    setIsGameFinished(false);
  };

  const currentRoomData = rooms.find(r => r.id === gameState.currentRoom);

  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden relative selection:bg-blue-100 italic-none">
      {/* Background World Animation (subtle) */}
      <div className="fixed inset-0 pointer-events-none opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-blue-200"></div>
      </div>

      {/* Header / HUD */}
      <header className="fixed top-0 left-0 right-0 z-40 p-4 flex justify-between items-center pointer-events-none">
        <div className="flex gap-3 items-center pointer-events-auto">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="glass rounded-2xl px-5 py-3 flex items-center gap-3 shadow-sm"
          >
            <div className="bg-blue-500 p-2 rounded-xl text-white">
              <Droplets size={20} />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Kurtarılan Su</div>
              <div className="text-xl font-bold text-blue-600 leading-none">{gameState.score} <span className="text-sm font-medium">Litre</span></div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="glass rounded-2xl px-4 py-3 flex items-center gap-2 shadow-sm"
          >
            <div className="flex gap-1">
              {[...Array(3)].map((_, i) => (
                <Heart 
                  key={i} 
                  size={20} 
                  className={i < gameState.lives ? "fill-rose-500 text-rose-500" : "text-slate-300"} 
                />
              ))}
            </div>
          </motion.div>
        </div>

        <div className="flex gap-2 pointer-events-auto">
          <button className="glass p-3 rounded-2xl text-slate-600 hover:bg-white transition-colors">
            <Info size={20} />
          </button>
        </div>
      </header>

      <main className="pt-24 pb-12 px-4 max-w-4xl mx-auto h-[calc(100vh-2rem)] flex flex-col">
        <AnimatePresence mode="wait">
          {gameState.isGameOver ? (
            <motion.div
              key="gameover"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center space-y-8"
            >
              <div className="w-32 h-32 bg-slate-200 rounded-full flex items-center justify-center text-slate-400 shadow-2xl">
                <Skull size={64} />
              </div>
              <div className="space-y-4">
                <h2 className="text-4xl font-black text-slate-900 uppercase">SU TÜKENDİ!</h2>
                <p className="text-xl text-slate-500 max-w-md mx-auto">
                  Tüm canlarını kaybettin. Ancak pes etme! Suyu korumayı tekrar dene.
                </p>
              </div>
              <button 
                onClick={resetGame}
                className="bg-slate-900 px-8 py-4 rounded-2xl text-white font-bold text-lg shadow-lg hover:bg-slate-800 transition-all flex items-center gap-2 mx-auto"
              >
                <RotateCcw size={20} />
                Tekrar Dene
              </button>
            </motion.div>
          ) : !gameState.currentRoom && !isGameFinished ? (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex-1 flex flex-col justify-center gap-8"
            >
              <div className="text-center space-y-2">
                <motion.h1 
                  className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight"
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                >
                  H2O <span className="text-blue-500">KAHRAMANI</span>
                </motion.h1>
                <p className="text-slate-500 max-w-md mx-auto text-lg leading-relaxed font-medium">
                  Evdeki su sızıntılarını bul ve dünyayı kurtar! Hangi odayla başlamak istersin?
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {rooms.map((room) => {
                  const completedInRoom = room.tasks.filter(t => gameState.completedTasks.includes(t.id)).length;
                  const totalInRoom = room.tasks.length;
                  const isDone = completedInRoom === totalInRoom;

                  return (
                    <motion.button
                      key={room.id}
                      whileHover={{ y: -8, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSelectRoom(room.id)}
                      className="group relative h-80 rounded-[2.5rem] overflow-hidden shadow-xl shadow-blue-900/5 ring-1 ring-slate-200"
                    >
                      <img 
                        src={room.image} 
                        alt={room.name} 
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent"></div>
                      
                      <div className="absolute bottom-0 left-0 right-0 p-8 text-left">
                        <div className="flex justify-between items-end">
                          <div className="space-y-1">
                            <h3 className="text-2xl font-bold text-white">{room.name}</h3>
                            <p className="text-white/70 text-sm font-medium line-clamp-1">{room.description}</p>
                          </div>
                          {isDone && (
                            <div className="bg-emerald-500 p-2 rounded-full text-white">
                              <CheckCircle2 size={24} />
                            </div>
                          )}
                        </div>
                        
                        <div className="mt-4 h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${(completedInRoom / totalInRoom) * 100}%` }}
                            className="h-full bg-blue-400"
                          />
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          ) : isGameFinished ? (
            <motion.div
              key="finished"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center space-y-8"
            >
              <div className="relative">
                <motion.div 
                  initial={{ rotate: -10, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="w-32 h-32 bg-yellow-400 rounded-full flex items-center justify-center text-white shadow-2xl shadow-yellow-200"
                >
                  <Trophy size={64} />
                </motion.div>
                <div className="absolute -top-4 -right-4 bg-emerald-500 p-3 rounded-2xl text-white shadow-lg animate-bounce">
                  <TreePine size={32} />
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-4xl font-black text-slate-900 uppercase">SU KAHRAMANI OLDUN!</h2>
                <p className="text-xl text-slate-500 max-w-md mx-auto">
                  Toplam <span className="text-blue-600 font-bold">{gameState.score} litre</span> su kurtardın! 
                  Bu miktar yaklaşık <span className="font-bold text-emerald-600">{(gameState.score / 10).toFixed(0)} yetişkin ağacı</span> bir hafta sulayabilir.
                </p>
              </div>

              <button 
                onClick={resetGame}
                className="water-gradient px-8 py-4 rounded-2xl text-white font-bold text-lg shadow-lg hover:shadow-blue-500/30 transition-all active:scale-95"
              >
                Yeniden Oyna
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="room"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col gap-6"
            >
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setGameState(prev => ({ ...prev, currentRoom: null }))}
                  className="glass p-3 rounded-2xl text-slate-600 hover:bg-white transition-colors pointer-events-auto"
                >
                  <ArrowLeft size={24} />
                </button>
                <div>
                  <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight">{currentRoomData?.name}</h2>
                  <p className="text-slate-500 font-medium">Sızıntı olan bölgelere tıkla!</p>
                </div>
              </div>

              <div className="relative flex-1 rounded-[3rem] overflow-hidden shadow-2xl bg-slate-200 ring-8 ring-white">
                <img 
                  src={currentRoomData?.image} 
                  alt={currentRoomData?.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/30"></div>

                {/* Task Indicators */}
                {currentRoomData?.tasks.map((task) => {
                  const Icon = ICON_MAP[task.icon] || Droplet;
                  return (
                    <motion.button
                      key={task.id}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleTaskComplete(task)}
                      disabled={task.isCompleted}
                      style={{ 
                        left: `${task.position.x}%`, 
                        top: `${task.position.y}%`,
                        transform: 'translate(-50%, -50%)'
                      }}
                      className={`absolute w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                        task.isCompleted 
                        ? task.isFailed 
                          ? 'bg-rose-500 text-white cursor-default shadow-lg shadow-rose-500/20'
                          : 'bg-emerald-500 text-white cursor-default shadow-lg shadow-emerald-500/20' 
                        : 'bg-white text-blue-500 shadow-xl task-pulse ring-4 ring-blue-500/30'
                      }`}
                    >
                      {task.isCompleted ? (task.isFailed ? <XCircle size={24} /> : <CheckCircle2 size={24} />) : <Icon size={24} />}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Fact Modal */}
      <AnimatePresence>
        {gameState.showFact && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 10 }}
              className="bg-white rounded-[2.5rem] p-8 max-w-sm w-full shadow-2xl text-center space-y-6 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-2 water-gradient"></div>
              
              <div className="inline-flex p-4 rounded-3xl bg-blue-50 text-blue-600">
                <CheckCircle2 size={32} />
              </div>

              <div className="space-y-4">
                <h4 className="text-xl font-bold text-slate-900">
                  {rooms.find(r => r.tasks.some(t => t.id === gameState.completedTasks[gameState.completedTasks.length-1]))?.tasks.find(t => t.id === gameState.completedTasks[gameState.completedTasks.length-1])?.isFailed 
                    ? "Bilgi Molası" 
                    : "Doğru Cevap!"}
                </h4>
                <p className="text-slate-600 leading-relaxed font-medium">
                  {gameState.showFact}
                </p>
              </div>

              <button 
                onClick={closeFact}
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-colors"
              >
                Harika, Devam Et!
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Quiz Modal */}
      <AnimatePresence>
        {gameState.activeQuiz && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-[3rem] p-10 max-w-md w-full shadow-3xl space-y-8 relative overflow-hidden ring-1 ring-slate-100"
            >
              <div className="absolute top-0 left-0 right-0 h-3 water-gradient"></div>
              
              <div className="flex justify-between items-start">
                <div className="bg-blue-100 p-4 rounded-3xl text-blue-600">
                  <div className="flex items-center gap-2">
                    <Droplet size={24} />
                    <span className="font-bold">+{gameState.activeQuiz.literSaving}L</span>
                  </div>
                </div>
                <button 
                  onClick={() => setGameState(prev => ({ ...prev, activeQuiz: null }))}
                  className="p-2 text-slate-400 hover:text-slate-900 transition-colors"
                >
                  <ArrowLeft size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-black text-slate-900 leading-tight">
                  {gameState.activeQuiz.question}
                </h3>
                <p className="text-slate-500 font-medium">Doğru cevabı seçerek suyu kurtar!</p>
              </div>

              <div className="grid gap-3">
                {gameState.activeQuiz.options?.map((option, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnswerSelection(index)}
                    className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 hover:bg-blue-50 border-2 border-transparent hover:border-blue-200 text-left transition-all group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-slate-200 group-hover:bg-blue-200 flex items-center justify-center text-xs font-bold text-slate-500 group-hover:text-blue-600">
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span className="font-semibold text-slate-700 group-hover:text-blue-700">{option}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer Progress */}
      {!gameState.currentRoom && !isGameFinished && (
        <footer className="fixed bottom-0 left-0 right-0 p-6 flex justify-center pointer-events-none">
          <div className="glass px-6 py-3 rounded-full flex items-center gap-4 text-sm font-bold text-slate-500 pointer-events-auto">
            <span>Dünya Su Sağlığı:</span>
            <div className="w-48 h-3 bg-slate-200 rounded-full overflow-hidden">
              <motion.div 
                className="h-full water-gradient"
                animate={{ width: `${(gameState.completedTasks.length / rooms.reduce((acc, r) => acc + r.tasks.length, 0)) * 100}%` }}
              />
            </div>
            <span className="text-blue-600">{Math.round((gameState.completedTasks.length / rooms.reduce((acc, r) => acc + r.tasks.length, 0)) * 100)}%</span>
          </div>
        </footer>
      )}
    </div>
  );
}
