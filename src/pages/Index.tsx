import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus, ListChecks } from 'lucide-react';
import { useTodos } from '@/hooks/useTodos';
import { TodoItem } from '@/components/TodoItem';

type Filter = 'all' | 'active' | 'completed';

export default function Index() {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted, remaining, completedCount } = useTodos();
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const handleAdd = () => {
    if (input.trim()) {
      addTodo(input);
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleAdd();
  };

  const filtered = todos.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const filters: { label: string; value: Filter }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Done', value: 'completed' },
  ];

  return (
    <div className="min-h-screen bg-background flex items-start justify-center px-4 pt-16 sm:pt-24 pb-12">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
            <ListChecks className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Todo</h1>
            <p className="text-sm text-muted-foreground">
              {remaining === 0 && todos.length === 0
                ? 'Add your first task'
                : remaining === 0
                ? 'All done!'
                : `${remaining} task${remaining !== 1 ? 's' : ''} remaining`}
            </p>
          </div>
        </div>

        {/* Input */}
        <div className="flex gap-2 mb-4">
          <Input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="What needs to be done?"
            className="h-11"
          />
          <Button onClick={handleAdd} className="h-11 px-4 shrink-0">
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>

        {/* Filter tabs */}
        {todos.length > 0 && (
          <div className="flex items-center gap-1 mb-3">
            {filters.map(f => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  filter === f.value
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                {f.label}
              </button>
            ))}
            {completedCount > 0 && (
              <button
                onClick={clearCompleted}
                className="ml-auto px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-destructive transition-colors"
              >
                Clear done
              </button>
            )}
          </div>
        )}

        {/* Todo list */}
        <Card className="overflow-hidden">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-muted-foreground text-sm">
              {todos.length === 0
                ? 'Your task list is empty'
                : filter === 'active'
                ? 'No active tasks'
                : 'No completed tasks'}
            </div>
          ) : (
            filtered.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))
          )}
        </Card>

        {/* Footer hint */}
        {todos.length > 0 && (
          <p className="text-center text-xs text-muted-foreground mt-4">
            Double-click a task to edit it
          </p>
        )}
      </div>
    </div>
  );
}
