import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteStudent, setEditingStudent } from '../store/slices/studentSlice';

export default function StudentTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const students = useSelector(state => state.students.list);
  const dispatch = useDispatch();

  const filteredData = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="mb-4">
        <label className="block font-semibold mb-1">Tìm kiếm theo tên...</label>
        <input 
          className="w-full border p-2 rounded border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-800 text-white">
            <th className="p-3 text-left">Mã SV</th>
            <th className="p-3 text-left">Họ tên</th>
            <th className="p-3 text-left">Số điện thoại</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map(s => (
            <tr key={s.id} className="border-b">
              <td className="p-3">{s.id}</td>
              <td className="p-3">{s.name}</td>
              <td className="p-3">{s.phone}</td>
              <td className="p-3">{s.email}</td>
              <td className="p-3 space-x-2">
                <button onClick={() => dispatch(setEditingStudent(s))} className="bg-blue-500 text-white px-3 py-1 rounded">Sửa</button>
                <button onClick={() => dispatch(deleteStudent(s.id))} className="bg-red-500 text-white px-3 py-1 rounded">Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}