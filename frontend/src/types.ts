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

export interface RoomMember {
  userId: string;
  color: string;
  x?: number;
  y?: number;
}

export interface Room {
  id: string;
  code: string;
  name: string;
  createdAt: number;
}
