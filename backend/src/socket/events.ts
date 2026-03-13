export type BrushType = 'wobbly' | 'spray' | 'gravity' | 'echo' | 'ribbon';

export interface Point {
  x: number;
  y: number;
  pressure?: number;
}

export interface Stroke {
  id: string;
  roomId: string;
  brushType: BrushType;
  color: string;
  points: Point[];
  createdAt: number;
}

export interface ServerToClientEvents {
  room_history: (data: { strokes: Stroke[] }) => void;
  stroke_live: (data: { senderId: string; brushType: BrushType; color: string; points: Point[] }) => void;
  stroke_committed: (data: { stroke: Stroke }) => void;
  stroke_removed: (data: { strokeId: string }) => void;
  canvas_cleared: (data: { roomId: string }) => void;
  cursor_update: (data: { userId: string; x: number; y: number; color: string }) => void;
  peer_joined: (data: { userId: string; color: string }) => void;
  peer_left: (data: { userId: string }) => void;
  error: (data: { message: string }) => void;
}

export interface ClientToServerEvents {
  join_room: (data: { roomId: string }) => void;
  leave_room: (data: { roomId: string }) => void;
  live_stroke: (data: { roomId: string; brushType: BrushType; color: string; points: Point[] }) => void;
  commit_stroke: (data: { roomId: string; brushType: BrushType; color: string; points: Point[] }) => void;
  cursor_move: (data: { roomId: string; x: number; y: number }) => void;
  undo_stroke: (data: { roomId: string; strokeId: string }) => void;
  clear_canvas: (data: { roomId: string }) => void;
}

export interface SocketData {
  userId: string;
  roomId: string;
  color: string;
}
