const categories = ['Genel', 'Okul', 'Staj', 'Kişisel'];

export default function TaskForm({ form, onChange, onSubmit, isEditing, onCancel }) {
  return (
    <div className="card shadow-sm border-0">
      <div className="card-body p-4">
        <h2 className="h4 mb-3">{isEditing ? 'Görevi Güncelle' : 'Yeni Görev Ekle'}</h2>
        <form onSubmit={onSubmit} className="row g-3">
          <div className="col-12">
            <label className="form-label">Başlık</label>
            <input
              type="text"
              className="form-control"
              name="title"
              value={form.title}
              onChange={onChange}
              placeholder="Örn: Proje teslim dosyasını hazırla"
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Kategori</label>
            <select className="form-select" name="category" value={form.category} onChange={onChange}>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-6 d-flex align-items-end">
            <div className="form-check form-switch mb-2">
              <input
                className="form-check-input"
                type="checkbox"
                id="completed"
                name="completed"
                checked={form.completed}
                onChange={onChange}
              />
              <label className="form-check-label" htmlFor="completed">
                Tamamlandı olarak işaretle
              </label>
            </div>
          </div>

          <div className="col-12">
            <label className="form-label">Açıklama</label>
            <textarea
              className="form-control"
              rows="4"
              name="description"
              value={form.description}
              onChange={onChange}
              placeholder="Görevle ilgili kısa not yaz..."
              required
            />
          </div>

          <div className="col-12 d-flex gap-2">
            <button type="submit" className="btn btn-primary px-4">
              {isEditing ? 'Güncelle' : 'Ekle'}
            </button>
            {isEditing && (
              <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>
                Vazgeç
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
