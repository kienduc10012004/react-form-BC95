import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addStudent,
  deleteStudent,
  setEditingStudent,
  updateStudent,
  clearEditingStudent,
} from "./store/slices/studentSlice";

const App = () => {
  const dispatch = useDispatch();

  const { studentList, editingStudent } = useSelector(
    (state) => state.students
  );

  const [formData, setFormData] = useState({
    maSV: "",
    hoTen: "",
    soDienThoai: "",
    email: "",
  });

  const [errors, setErrors] = useState({});
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    if (editingStudent) {
      setFormData(editingStudent);
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.maSV.trim()) {
      newErrors.maSV = "Mã SV không được bỏ trống";
    }

    if (!formData.hoTen.trim()) {
      newErrors.hoTen = "Họ tên không được bỏ trống";
    }

    if (!formData.soDienThoai.trim()) {
      newErrors.soDienThoai = "Số điện thoại không được bỏ trống";
    } else if (!/^[0-9]{10,11}$/.test(formData.soDienThoai)) {
      newErrors.soDienThoai = "Số điện thoại phải từ 10 - 11 số";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email không được bỏ trống";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Email không hợp lệ";
    }

    const isDuplicate = studentList.some(
      (sv) => sv.maSV === formData.maSV && !editingStudent
    );

    if (isDuplicate) {
      newErrors.maSV = "Mã SV đã tồn tại";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setFormData({
      maSV: "",
      hoTen: "",
      soDienThoai: "",
      email: "",
    });

    setErrors({});
    dispatch(clearEditingStudent());
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (editingStudent) {
      dispatch(updateStudent(formData));
    } else {
      dispatch(addStudent(formData));
    }

    resetForm();
  };

  const handleEdit = (student) => {
    dispatch(setEditingStudent(student));
  };

  const handleDelete = (maSV) => {
    if (window.confirm("Bạn có chắc muốn xoá sinh viên này không?")) {
      dispatch(deleteStudent(maSV));
    }
  };

  const filteredStudents = studentList.filter((sv) => {
    const keyword = searchText.toLowerCase();

    return (
      sv.maSV.toLowerCase().includes(keyword) ||
      sv.hoTen.toLowerCase().includes(keyword) ||
      sv.soDienThoai.toLowerCase().includes(keyword) ||
      sv.email.toLowerCase().includes(keyword)
    );
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto bg-white p-6 shadow-md">
        <h2 className="bg-gray-800 text-white text-2xl font-bold px-4 py-3 mb-4">
          Thông tin sinh viên
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium mb-1">Mã SV</label>
              <input
                type="text"
                name="maSV"
                value={formData.maSV}
                onChange={handleChange}
                disabled={!!editingStudent}
                className="w-full border border-gray-300 px-3 py-2 rounded outline-none focus:border-blue-500 disabled:bg-gray-200"
              />
              {errors.maSV && (
                <p className="text-red-500 text-sm mt-1">{errors.maSV}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Họ tên</label>
              <input
                type="text"
                name="hoTen"
                value={formData.hoTen}
                onChange={handleChange}
                className="w-full border border-gray-300 px-3 py-2 rounded outline-none focus:border-blue-500"
              />
              {errors.hoTen && (
                <p className="text-red-500 text-sm mt-1">{errors.hoTen}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Số điện thoại
              </label>
              <input
                type="text"
                name="soDienThoai"
                value={formData.soDienThoai}
                onChange={handleChange}
                className="w-full border border-gray-300 px-3 py-2 rounded outline-none focus:border-blue-500"
              />
              {errors.soDienThoai && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.soDienThoai}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="text"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 px-3 py-2 rounded outline-none focus:border-blue-500"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>
          </div>

          <div className="mt-5 flex gap-3">
            <button
              type="submit"
              className={`px-4 py-2 rounded text-white font-medium ${
                editingStudent
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {editingStudent ? "Cập nhật sinh viên" : "Thêm sinh viên"}
            </button>

            {editingStudent && (
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 rounded bg-gray-500 hover:bg-gray-600 text-white font-medium"
              >
                Huỷ
              </button>
            )}
          </div>
        </form>

        <div className="mt-6">
          <input
            type="text"
            placeholder="Tìm kiếm theo mã, họ tên, số điện thoại, email..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full border border-gray-300 px-4 py-2 rounded outline-none focus:border-blue-500"
          />
        </div>

        <div className="overflow-x-auto mt-5">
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
              {filteredStudents.length > 0 ? (
                filteredStudents.map((sv) => (
                  <tr key={sv.maSV} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3">{sv.maSV}</td>
                    <td className="px-4 py-3">{sv.hoTen}</td>
                    <td className="px-4 py-3">{sv.soDienThoai}</td>
                    <td className="px-4 py-3">{sv.email}</td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => handleEdit(sv)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded mr-2"
                      >
                        Sửa
                      </button>

                      <button
                        onClick={() => handleDelete(sv.maSV)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                      >
                        Xoá
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center text-gray-500 py-5"
                  >
                    Không tìm thấy sinh viên
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default App;