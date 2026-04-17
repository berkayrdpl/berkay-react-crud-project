import { useMemo, useState } from 'react';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { createEmptyTask } from '../interfaces/task';

const initialTasks = [
  {
    id: 1,
    title: 'React proje sunumunu tamamla',
    category: 'Okul',
    description: 'CRUD işlemlerini ve ekran görüntüsünü teslim dosyasına ekle.',
    completed: false,
  },
  {
    id: 2,
    title: 'Staj raporunu düzenle',
    category: 'Staj',
    description: 'Eksik başlıkları kontrol et ve PDF çıktısını hazırla.',
    completed: true,
  },
];

export default function TodoPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const [form, setForm] = useState(createEmptyTask());
  const [editingId, setEditingId] = useState(null);
  const [query, setQuery] = useState('');

  const filteredTasks = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();
    if (!normalizedQuery) return tasks;

    return tasks.filter((task) =>
      [task.title, task.category, task.description].some((field) =>
        field.toLowerCase().includes(normalizedQuery)
      )
    );
  }, [tasks, query]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const resetForm = () => {
    setForm(createEmptyTask());
    setEditingId(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (editingId) {
      setTasks((current) => current.map((task) => (task.id === editingId ? { ...form, id: editingId } : task)));
    } else {
      setTasks((current) => [{ ...form, id: Date.now() }, ...current]);
    }

    resetForm();
  };

  const handleEdit = (task) => {
    setEditingId(task.id);
    setForm(task);
  };

  const handleDelete = (id) => {
    setTasks((current) => current.filter((task) => task.id !== id));
    if (editingId === id) resetForm();
  };

  const handleToggleComplete = (id) => {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
    );
  };

  return (
    <div className="min-vh-100 page-bg py-5">
      <div className="container">
        <div className="text-center mb-5">
          <span className="badge text-bg-primary px-3 py-2 mb-3">ReactJS + Bootstrap 5</span>
          <h1 className="display-6 fw-bold">Görev Takip CRUD Uygulaması</h1>
          <p className="lead text-secondary mx-auto intro-text">
            Ekle, listele, güncelle ve sil işlemlerini tek ekranda yöneten sade bir React projesi.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-lg-5">
            <TaskForm
              form={form}
              onChange={handleChange}
              onSubmit={handleSubmit}
              isEditing={Boolean(editingId)}
              onCancel={resetForm}
            />
          </div>

          <div className="col-lg-7">
            <div className="card shadow-sm border-0 mb-3">
              <div className="card-body p-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Listede ara..."
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>
            </div>
            <TaskList
              tasks={filteredTasks}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggleComplete={handleToggleComplete}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
