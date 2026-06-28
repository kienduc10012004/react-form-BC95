import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

const App = () => {
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-6xl bg-white p-6 shadow-md">
        <StudentForm />
        <StudentTable />
      </div>
    </main>
  );
};

export default App;
