import { useState } from 'react';

export default function StudentForm({ students, onAdd }) {
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Doğrulama: İsim boş olmamalı, not 0-100 arası olmalı [cite: 81]
    if (!name || grade === '') {
      setError('Lütfen tüm alanları doldurun.');
      return;
    }

    if (Number(grade) < 0 || Number(grade) > 100) {
      setError('Not 0 ile 100 arasında olmalıdır.');
      return;
    }

    // Aynı isimde öğrenci var mı kontrolü (Büyük/küçük harf duyarsız) 
    const exists = students.find(s => s.name.toLowerCase() === name.toLowerCase());
    if (exists) {
      setError('Bu isimde bir öğrenci zaten mevcut.');
      return;
    }

    // Eğer her şey yolundaysa ekle [cite: 83-84]
    onAdd({
      id: Date.now(),
      name: name,
      grade: Number(grade)
    });

    // Formu temizle
    setName('');
    setGrade('');
    setError('');
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input 
        className="input" 
        placeholder="Öğrenci Adı" 
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input 
        className="input input-grade" 
        type="number" 
        placeholder="Not" 
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
      />
      <button className="btn" type="submit">Ekle</button>
      {error && <span className="form-error">{error}</span>}
    </form>
  );
}