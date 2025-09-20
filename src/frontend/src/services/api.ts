const API_BASE = 'http://localhost:8000/api';

export interface Task {
  id: number;
  title: string;
  description?: string;
  isCompleted: boolean;
  priority: 'low' | 'medium' | 'high';
  status: 'todo' | 'in_progress' | 'done';
  dueDate?: string;
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  priority?: 'low' | 'medium' | 'high';
  status?: 'todo' | 'in_progress' | 'done';
  dueDate?: string;
  isCompleted?: boolean;
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  priority?: 'low' | 'medium' | 'high';
  status?: 'todo' | 'in_progress' | 'done';
  dueDate?: string;
  isCompleted?: boolean;
}

// Tasks API
export const tasksApi = {
  getAll: async (): Promise<Task[]> => {
    const response = await fetch(`${API_BASE}/tasks/all`);
    return response.json();
  },

  getOne: async (id: number): Promise<Task> => {
    const response = await fetch(`${API_BASE}/tasks/${id}`);
    return response.json();
  },

  create: async (data: CreateTaskDto): Promise<Task> => {
    const response = await fetch(`${API_BASE}/tasks/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  update: async (id: number, data: UpdateTaskDto): Promise<Task> => {
    const response = await fetch(`${API_BASE}/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  delete: async (id: number): Promise<void> => {
    await fetch(`${API_BASE}/tasks/${id}`, {
      method: 'DELETE',
    });
  },

  updateDoneStatus: async (id: number, isCompleted: boolean): Promise<Task> => {
    const response = await fetch(`${API_BASE}/tasks/${id}/done`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isCompleted }),
    });
    return response.json();
  },

  getByStatus: async (status: string): Promise<Task[]> => {
    const response = await fetch(`${API_BASE}/tasks/status/${status}`);
    return response.json();
  },

  getByPriority: async (priority: string): Promise<Task[]> => {
    const response = await fetch(`${API_BASE}/tasks/priority/${priority}`);
    return response.json();
  },

  getOverdue: async (ascending?: boolean): Promise<Task[]> => {
    const params = ascending ? '?ascending=true' : '';
    const response = await fetch(`${API_BASE}/tasks/overdue${params}`);
    return response.json();
  },
};