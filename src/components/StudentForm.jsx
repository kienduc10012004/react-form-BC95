import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import {
  addStudent,
  clearEditingStudent,
  updateStudent,
} from "../store/slices/studentSlice";

const emptyStudent = {
  maSV: "",
  hoTen: "",
  soDienThoai: "",
  email: "",
};

export default function StudentForm() {
  const dispatch = useDispatch();
  const { studentList, editingStudent } = useSelector((state) => state.students);

  const formSchema = Yup.object({
    maSV: Yup.string()
      .trim()
      .matches(/^\d+$/, "Mã SV chỉ được nhập chữ số")
      .length(8, "Mã SV phải có 8 chữ số")
      .required("Mã SV là bắt buộc")
      .test("unique-maSV", "Mã SV đã tồn tại", (value) => {
        if (!value || editingStudent?.maSV === value) return true;

        return !studentList.some((student) => student.maSV === value);
      }),
    hoTen: Yup.string().trim().required("Họ tên là bắt buộc"),
    soDienThoai: Yup.string()
      .trim()
      .matches(
        /^(09|08|07|05|03)\d{8}$/,
        "Số điện thoại phải bắt đầu bằng 09, 08, 07, 05, 03 và có 10 chữ số"
      )
      .required("Số điện thoại là bắt buộc"),
    email: Yup.string()
      .trim()
      .email("Email không hợp lệ")
      .required("Email là bắt buộc"),
  });

  const formik = useFormik({
    initialValues: editingStudent || emptyStudent,
    enableReinitialize: true,
    validationSchema: formSchema,
    onSubmit: (values, actions) => {
      const student = {
        maSV: values.maSV.trim(),
        hoTen: values.hoTen.trim(),
        soDienThoai: values.soDienThoai.trim(),
        email: values.email.trim(),
      };

      if (editingStudent) {
        dispatch(updateStudent(student));
      } else {
        dispatch(addStudent(student));
      }

      actions.resetForm({ values: emptyStudent });
      dispatch(clearEditingStudent());
    },
  });

  const handleCancelEdit = () => {
    formik.resetForm({ values: emptyStudent });
    dispatch(clearEditingStudent());
  };

  const getError = (fieldName) => {
    return formik.touched[fieldName] && formik.errors[fieldName];
  };

  return (
    <section>
      <h2 className="mb-4 bg-gray-800 px-4 py-3 text-2xl font-bold text-white">
        Thông tin sinh viên
      </h2>

      <form onSubmit={formik.handleSubmit}>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">Mã SV</label>
            <input
              type="text"
              name="maSV"
              value={formik.values.maSV}
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              disabled={!!editingStudent}
              className="w-full rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 disabled:bg-gray-200"
            />
            {getError("maSV") && (
              <p className="mt-1 text-sm text-red-500">{formik.errors.maSV}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Họ tên</label>
            <input
              type="text"
              name="hoTen"
              value={formik.values.hoTen}
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              className="w-full rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
            />
            {getError("hoTen") && (
              <p className="mt-1 text-sm text-red-500">{formik.errors.hoTen}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Số điện thoại
            </label>
            <input
              type="text"
              name="soDienThoai"
              value={formik.values.soDienThoai}
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              className="w-full rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
            />
            {getError("soDienThoai") && (
              <p className="mt-1 text-sm text-red-500">
                {formik.errors.soDienThoai}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input
              type="text"
              name="email"
              value={formik.values.email}
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              className="w-full rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
            />
            {getError("email") && (
              <p className="mt-1 text-sm text-red-500">{formik.errors.email}</p>
            )}
          </div>
        </div>

        <div className="mt-5 flex gap-3">
          <button
            type="submit"
            className={`rounded px-4 py-2 font-medium text-white ${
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
              onClick={handleCancelEdit}
              className="rounded bg-gray-500 px-4 py-2 font-medium text-white hover:bg-gray-600"
            >
              Hủy
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
