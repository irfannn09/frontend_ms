export interface CategoryEvent {
  id: number;
  name: string;
  events?: Event[];
}

export interface Pembicara {
  id: number;
  name: string;
  expertise: string;
  bio: string;
  events?: Event[];
}

export interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  location: string;
  categoryId: number;
  pembicaraId: number;
  category?: CategoryEvent;
  pembicara?: Pembicara;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}
