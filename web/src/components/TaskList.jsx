export default function TaskList({ tasks, onEdit, onDelete, onToggleComplete }) {
  if (tasks.length === 0) {
    return (
      <div className="card shadow-sm border-0">
        <div className="card-body p-4 text-center text-muted">
          Henüz görev eklenmedi. Soldaki formdan ilk kaydı oluşturabilirsin.
        </div>
      </div>
    );
  }

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h4 mb-0">Görev Listesi</h2>
          <span className="badge text-bg-dark">{tasks.length} kayıt</span>
        </div>

        <div className="list-group">
          {tasks.map((task) => (
            <div key={task.id} className="list-group-item list-group-item-action border rounded-3 mb-2">
              <div className="d-flex justify-content-between gap-3 flex-wrap">
                <div>
                  <div className="d-flex align-items-center gap-2 mb-2 flex-wrap">
                    <h3 className={`h5 mb-0 ${task.completed ? 'text-decoration-line-through text-muted' : ''}`}>
                      {task.title}
                    </h3>
                    <span className="badge rounded-pill text-bg-primary">{task.category}</span>
                    <span className={`badge rounded-pill ${task.completed ? 'text-bg-success' : 'text-bg-warning'}`}>
                      {task.completed ? 'Tamamlandı' : 'Devam Ediyor'}
                    </span>
                  </div>
                  <p className="mb-0 text-secondary">{task.description}</p>
                </div>

                <div className="d-flex gap-2 align-items-start">
                  <button className="btn btn-sm btn-outline-success" onClick={() => onToggleComplete(task.id)}>
                    Durum
                  </button>
                  <button className="btn btn-sm btn-outline-primary" onClick={() => onEdit(task)}>
                    Güncelle
                  </button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(task.id)}>
                    Sil
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
