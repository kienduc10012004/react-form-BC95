import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteStudent, setEditingStudent } from "../store/slices/studentSlice";

export default function StudentTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const students = useSelector((state) => state.students.studentList);
  const dispatch = useDispatch();

  const filteredData = students.filter((student) => {
    const keyword = searchTerm.trim().toLowerCase();

    return (
      student.maSV.toLowerCase().includes(keyword) ||
      student.hoTen.toLowerCase().includes(keyword) ||
      student.soDienThoai.toLowerCase().includes(keyword) ||
      student.email.toLowerCase().includes(keyword)
    );
  });

  const handleDelete = (maSV) => {
    if (window.confirm("Bạn có chắc muốn xóa sinh viên này không?")) {
      dispatch(deleteStudent(maSV));
    }
  };

  return (
    <section className="mt-6">
      <input
        type="text"
        placeholder="Tìm kiếm theo mã, họ tên, số điện thoại, email..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        className="w-full rounded border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
      />

      <div className="mt-5 overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="px-4 py-3 text-left">Mã SV</th>
              <th className="px-4 py-3 text-left">Họ tên</th>
              <th className="px-4 py-3 text-left">Số điện thoại</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-center">Hành động</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((student) => (
                <tr key={student.maSV} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3">{student.maSV}</td>
                  <td className="px-4 py-3">{student.hoTen}</td>
                  <td className="px-4 py-3">{student.soDienThoai}</td>
                  <td className="px-4 py-3">{student.email}</td>
                  <td className="px-4 py-3 text-center">
                    <button
                      type="button"
                      onClick={() => dispatch(setEditingStudent(student))}
                      className="mr-2 rounded bg-yellow-500 px-3 py-1 text-white hover:bg-yellow-600"
                    >
                      Sửa
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(student.maSV)}
                      className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="py-5 text-center text-gray-500">
                  Không tìm thấy sinh viên
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
