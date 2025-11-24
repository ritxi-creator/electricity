export enum ComponentType {
  BATTERY = 'BATTERY',
  BULB = 'BULB',
  SWITCH_OPEN = 'SWITCH_OPEN',
  SWITCH_CLOSED = 'SWITCH_CLOSED',
  WIRE = 'WIRE',
  RESISTOR = 'RESISTOR',
  FAN = 'FAN',
  EMPTY = 'EMPTY'
}

export interface CircuitSlot {
  id: number;
  type: ComponentType;
  label: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number; // Index
  explanation: string;
}

export interface Lesson {
  id: string;
  title: string;
  emoji: string;
  content: string;
}
