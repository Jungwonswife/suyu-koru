export type RoomId = 'kitchen' | 'bathroom' | 'garden';

export interface Task {
  id: string;
  name: string;
  description: string;
  literSaving: number;
  isCompleted: boolean;
  isFailed?: boolean;
  position: { x: number; y: number }; // Percentage for positioning on UI
  icon: string;
  fact: string;
  question?: string;
  options?: string[];
  correctAnswer?: number;
}

export interface Room {
  id: RoomId;
  name: string;
  image: string;
  tasks: Task[];
  description: string;
}

export interface GameState {
  currentRoom: RoomId | null;
  score: number;
  completedTasks: string[];
  showFact: string | null;
  activeQuiz: Task | null;
  lives: number;
  isGameOver: boolean;
}
