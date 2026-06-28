import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  studentList: [
    {
      maSV: "12234567",
      hoTen: "Nguyễn Văn A",
      soDienThoai: "0938111111",
      email: "nguyenvana@gmail.com",
    },
    {
      maSV: "11234567",
      hoTen: "Nguyễn Văn B",
      soDienThoai: "0938222322",
      email: "nguyenvanb@gmail.com",
    },
  ],
  editingStudent: null,
};

const studentSlice = createSlice({
  name: "students",
  initialState,
  reducers: {
    addStudent: (state, action) => {
      state.studentList.push(action.payload);
    },

    deleteStudent: (state, action) => {
      state.studentList = state.studentList.filter(
        (student) => student.maSV !== action.payload
      );
    },

    setEditingStudent: (state, action) => {
      state.editingStudent = action.payload;
    },

    updateStudent: (state, action) => {
      const index = state.studentList.findIndex(
        (student) => student.maSV === action.payload.maSV
      );

      if (index !== -1) {
        state.studentList[index] = action.payload;
      }

      state.editingStudent = null;
    },

    clearEditingStudent: (state) => {
      state.editingStudent = null;
    },
  },
});

export const {
  addStudent,
  deleteStudent,
  setEditingStudent,
  updateStudent,
  clearEditingStudent,
} = studentSlice.actions;

export default studentSlice.reducer;
