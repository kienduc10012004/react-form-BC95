import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addStudent, updateStudent } from '../store/slices/studentSlice';

export default function StudentForm() {
  const [form, setForm] = useState({ id: '', name: '', phone: '', email: '' });
  const dispatch = useDispatch();
  const editingStudent = useSelector(state => state.students.editingStudent);

  useEffect(() => {
    if (editingStudent) setForm(editingStudent);
  }, [editingStudent]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingStudent) {
      dispatch(updateStudent(form));
    } else {
      dispatch(addStudent({ ...form, id: Date.now().toString() }));
    }
    setForm({ id: '', name: '', phone: '', email: '' });
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="bg-gray-800 text-white p-4 font-bold text-lg mb-4">
        THÔNG TIN SINH VIÊN
      </div>
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block font-semibold">Mã SV</label>
          <input className="w-full border p-2 rounded" value={form.id} onChange={e => setForm({...form, id: e.target.value})} disabled={!!editingStudent} />
        </div>
        <div>
          <label className="block font-semibold">Họ tên</label>
          <input className="w-full border p-2 rounded" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        </div>
        <div>
          <label className="block font-semibold">Số điện thoại</label>
          <input className="w-full border p-2 rounded" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
        </div>
        <div>
          <label className="block font-semibold">Email</label>
          <input className="w-full border p-2 rounded" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        </div>
        <button type="submit" className="bg-green-600 text-white p-2 rounded w-32 hover:bg-green-700">
          {editingStudent ? 'Cập nhật' : 'Thêm sinh viên'}
        </button>
      </form>
    </div>
  );
}