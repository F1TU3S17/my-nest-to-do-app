import { useState, useEffect } from 'react';
import { tasksApi, type CreateTaskDto, type Task, type UpdateTaskDto } from '../services/api';
import {
  DndContext,
  type DragEndEvent,
  DragOverlay,
  type DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  useDroppable,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onToggleComplete: (task: Task) => void;
  onView: (task: Task) => void;
  isDone?: boolean;
}

interface ColumnProps {
  id: string;
  title: string;
  tasks: Task[];
  color: string;
  count: number;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onToggleComplete: (task: Task) => void;
  onView: (task: Task) => void;
  isDone?: boolean;
}

const Column = ({ id, title, tasks, color, count, onEdit, onDelete, onToggleComplete, onView, isDone = false }: ColumnProps) => {
  const { setNodeRef, isOver } = useDroppable({
    id,
  });

  return (
    <div
      ref={setNodeRef}
      className={`bg-slate-800/30 backdrop-blur-sm rounded-2xl p-6 border border-slate-700 ${isOver ? 'ring-2 ring-purple-500' : ''}`}
    >
      <div className="flex items-center mb-6">
        <div className={`w-3 h-3 ${color} rounded-full mr-3`}></div>
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <span className={`ml-auto px-2 py-1 rounded-full text-sm ${
          id === 'todo' ? 'bg-blue-500/20 text-blue-400' :
          id === 'in_progress' ? 'bg-yellow-500/20 text-yellow-400' :
          'bg-green-500/20 text-green-400'
        }`}>
          {count}
        </span>
      </div>
      <div className="space-y-4">
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggleComplete={onToggleComplete}
              onView={onView}
              isDone={isDone}
            />
          ))}
        </SortableContext>
        {tasks.length === 0 && (
          <div className="text-center py-8 text-slate-500">
            <div className="text-4xl mb-2">
              {id === 'todo' ? '📝' : id === 'in_progress' ? '⚡' : '🎉'}
            </div>
            <p>
              {id === 'todo' ? 'No tasks to do' : id === 'in_progress' ? 'No tasks in progress' : 'No completed tasks yet'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const TaskCard = ({ task, onEdit, onDelete, onToggleComplete, onView, isDone = false }: TaskCardProps) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'todo': return 'border-l-blue-500';
      case 'in_progress': return 'border-l-yellow-500';
      case 'done': return 'border-l-green-500';
      default: return 'border-l-gray-500';
    }
  };

  const isOverdue = (dueDate?: string) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date();
  };

  if (isDone) {
    return (
      <div
        className={`bg-slate-800/50 rounded-xl p-4 border-l-4 ${getStatusColor(task.status)} opacity-75`}
        onClick={() => onView(task)}
      >
        <div className="flex items-start justify-between mb-3">
          <h4 className="font-semibold text-slate-400 line-through">
            {task.title}
          </h4>
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(task);
              }}
              className="text-slate-400 hover:text-yellow-400 transition-colors"
            >
              ✏️
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(task.id);
              }}
              className="text-slate-400 hover:text-red-400 transition-colors"
            >
              🗑️
            </button>
          </div>
        </div>
        {task.description && (
          <p className="text-slate-500 text-sm mb-3 line-clamp-2">{task.description}</p>
        )}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`}></div>
            <span className="text-xs text-slate-600 capitalize">{task.priority}</span>
          </div>
          {task.dueDate && (
            <span className="text-xs text-slate-600">
              {new Date(task.dueDate).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>
    );
  }

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`bg-slate-800/50 rounded-xl p-4 border-l-4 ${getStatusColor(task.status)} hover:bg-slate-700/50 transition-all duration-200 cursor-grab active:cursor-grabbing group ${isDragging ? 'opacity-50' : ''}`}
      onClick={() => onView(task)}
    >
      <div className="flex items-start justify-between mb-3">
        <h4 className={`font-semibold ${task.isCompleted ? 'line-through text-slate-500' : 'text-white'}`}>
          {task.title}
        </h4>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {!isDone && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleComplete(task);
              }}
              className={`transition-colors ${task.isCompleted ? 'text-green-400' : 'text-slate-400 hover:text-green-400'}`}
            >
              ✓
            </button>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(task);
            }}
            className="text-slate-400 hover:text-yellow-400 transition-colors"
          >
            ✏️
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(task.id);
            }}
            className="text-slate-400 hover:text-red-400 transition-colors"
          >
            🗑️
          </button>
        </div>
      </div>
      {task.description && (
        <p className="text-slate-400 text-sm mb-3 line-clamp-2">{task.description}</p>
      )}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`}></div>
          <span className="text-xs text-slate-500 capitalize">{task.priority}</span>
        </div>
        {task.dueDate && (
          <span className={`text-xs ${isOverdue(task.dueDate) ? 'text-red-400' : 'text-slate-500'}`}>
            {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}
      </div>
    </div>
  );
};



const TasksPage = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [formData, setFormData] = useState<CreateTaskDto>({
    title: '',
    description: '',
    priority: 'medium',
    status: 'todo',
    isCompleted: false
  });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await tasksApi.getAll();
      setTasks(data);
    } catch (error) {
      console.error('Failed to load tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    if (!formData.title.trim()) return;
    try {
      await tasksApi.create(formData);
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        status: 'todo',
        isCompleted: false
      });
      setShowCreateForm(false);
      loadTasks();
    } catch (error) {
      console.error('Failed to create task:', error);
    }
  };

  const handleUpdate = async () => {
    if (!editingTask || !formData.title.trim()) return;
    try {
      await tasksApi.update(editingTask.id, formData as UpdateTaskDto);
      setEditingTask(null);
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        status: 'todo',
        isCompleted: false
      });
      loadTasks();
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    try {
      await tasksApi.delete(id);
      loadTasks();
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  const toggleComplete = async (task: Task) => {
    try {
      await tasksApi.updateDoneStatus(task.id, !task.isCompleted);
      loadTasks();
    } catch (error) {
      console.error('Failed to update task status:', error);
    }
  };

  const updateTaskStatus = async (taskId: number, newStatus: string) => {
    try {
      await tasksApi.update(taskId, { status: newStatus as any });
      loadTasks();
    } catch (error) {
      console.error('Failed to update task status:', error);
    }
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = tasks.find(t => t.id === active.id);
    setActiveTask(task || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const taskId = active.id as number;
    const newStatus = over.id as string;

    if (newStatus !== 'todo' && newStatus !== 'in_progress' && newStatus !== 'done') return;

    const task = tasks.find(t => t.id === taskId);
    if (!task || task.status === newStatus) return;

    updateTaskStatus(taskId, newStatus);
  };

  const handleViewTask = (task: Task) => {
    setSelectedTask(task);
  };

  const closeTaskModal = () => {
    setSelectedTask(null);
  };

  const startEdit = (task: Task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description || '',
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate,
      isCompleted: task.isCompleted
    });
  };

  const getTasksByStatus = (status: string) => {
    return tasks.filter(task => task.status === status);
  };



  const isOverdue = (dueDate?: string) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-400"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Total Tasks</p>
              <p className="text-2xl font-bold text-white">{tasks.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <span className="text-blue-400 text-xl">📋</span>
            </div>
          </div>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">To Do</p>
              <p className="text-2xl font-bold text-blue-400">{getTasksByStatus('todo').length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <span className="text-blue-400 text-xl">⏳</span>
            </div>
          </div>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">In Progress</p>
              <p className="text-2xl font-bold text-yellow-400">{getTasksByStatus('in_progress').length}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <span className="text-yellow-400 text-xl">⚡</span>
            </div>
          </div>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Completed</p>
              <p className="text-2xl font-bold text-green-400">{getTasksByStatus('done').length}</p>
            </div>
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
              <span className="text-green-400 text-xl">✅</span>
            </div>
          </div>
        </div>
      </div>

      {/* Add Task Button */}
      <div className="flex justify-center mb-8">
        <button
          onClick={() => {
            setFormData({
              title: '',
              description: '',
              priority: 'medium',
              status: 'todo',
              isCompleted: false,
              dueDate: new Date().toISOString().slice(0, 16)
            });
            setShowCreateForm(true);
          }}
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
        >
          + Add New Task
        </button>
      </div>

      {/* Create/Edit Form Modal */}
      {(showCreateForm || editingTask) && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-2xl p-8 w-full max-w-md border border-slate-700">
            <h3 className="text-2xl font-bold text-white mb-6">
              {editingTask ? 'Edit Task' : 'Create New Task'}
            </h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Task title..."
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <textarea
                placeholder="Description (optional)"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                rows={3}
              />
              <div className="grid grid-cols-2 gap-4">
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                  className="bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="low">Low Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="high">High Priority</option>
                </select>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <input
                type="datetime-local"
                value={formData.dueDate || ''}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={editingTask ? handleUpdate : handleCreate}
                className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-3 rounded-lg font-semibold transition-all duration-200"
              >
                {editingTask ? 'Update Task' : 'Create Task'}
              </button>
              <button
                onClick={() => {
                  setShowCreateForm(false);
                  setEditingTask(null);
                  setFormData({
                    title: '',
                    description: '',
                    priority: 'medium',
                    status: 'todo',
                    isCompleted: false
                  });
                }}
                className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Kanban Board */}
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <DragOverlay>
          {activeTask ? (
            <div className="bg-slate-800/80 rounded-xl p-4 border-l-4 border-l-blue-500 shadow-2xl rotate-3">
              <h4 className="font-semibold text-white">{activeTask.title}</h4>
              {activeTask.description && (
                <p className="text-slate-400 text-sm mt-2">{activeTask.description}</p>
              )}
            </div>
          ) : null}
        </DragOverlay>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Column
            id="todo"
            title="To Do"
            tasks={getTasksByStatus('todo')}
            color="bg-blue-500"
            count={getTasksByStatus('todo').length}
            onEdit={startEdit}
            onDelete={handleDelete}
            onToggleComplete={toggleComplete}
            onView={handleViewTask}
          />
          <Column
            id="in_progress"
            title="In Progress"
            tasks={getTasksByStatus('in_progress')}
            color="bg-yellow-500"
            count={getTasksByStatus('in_progress').length}
            onEdit={startEdit}
            onDelete={handleDelete}
            onToggleComplete={toggleComplete}
            onView={handleViewTask}
          />
          <Column
            id="done"
            title="Done"
            tasks={getTasksByStatus('done')}
            color="bg-green-500"
            count={getTasksByStatus('done').length}
            onEdit={startEdit}
            onDelete={handleDelete}
            onToggleComplete={toggleComplete}
            onView={handleViewTask}
            isDone={true}
          />
        </div>
      </DndContext>

      {/* Task View Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-2xl p-8 w-full max-w-2xl border border-slate-700 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{selectedTask.title}</h3>
                <div className="flex items-center gap-4 text-sm text-slate-400">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    selectedTask.status === 'todo' ? 'bg-blue-500/20 text-blue-400' :
                    selectedTask.status === 'in_progress' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {selectedTask.status.replace('_', ' ').toUpperCase()}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    selectedTask.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                    selectedTask.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {selectedTask.priority.toUpperCase()} PRIORITY
                  </span>
                  {selectedTask.isCompleted && (
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400">
                      COMPLETED
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={closeTaskModal}
                className="text-slate-400 hover:text-white transition-colors text-2xl"
              >
                ×
              </button>
            </div>

            {selectedTask.description && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-white mb-2">Description</h4>
                <p className="text-slate-300 leading-relaxed">{selectedTask.description}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {selectedTask.dueDate && (
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">Due Date</h4>
                  <p className={`text-slate-300 ${isOverdue(selectedTask.dueDate) ? 'text-red-400' : ''}`}>
                    {new Date(selectedTask.dueDate).toLocaleString()}
                    {isOverdue(selectedTask.dueDate) && ' (Overdue)'}
                  </p>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  startEdit(selectedTask);
                  closeTaskModal();
                }}
                className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-3 rounded-lg font-semibold transition-all duration-200"
              >
                Edit Task
              </button>
              <button
                onClick={closeTaskModal}
                className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksPage;