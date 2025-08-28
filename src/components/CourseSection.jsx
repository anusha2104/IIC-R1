import React from 'react';

const CoursesPage = () => {
  const courses = [
    { id: 1, title: "Data Structures", description: "Recorded lectures on stacks, queues, and trees." },
    { id: 2, title: "Operating Systems", description: "Processes, memory, and scheduling concepts." },
    { id: 3, title: "DBMS", description: "SQL, normalization, indexing, and transactions." },
  ];

  return (
    <div className="p-6 w-full">
      <h2 className="text-2xl font-bold mb-4">📚 Recorded Courses</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {courses.map((course) => (
          <div
            key={course.id}
            className="p-4 rounded-xl shadow-md bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 transition hover:shadow-lg"
          >
            <h3 className="text-lg font-semibold">
              <span style={{ backgroundColor: '#D3D3D3' }}>{course.title}</span>
            </h3>
            <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">{course.description}</p>
            <button className="mt-3 px-3 py-1 rounded-lg text-sm bg-emerald-500 text-white hover:bg-emerald-600 transition">
              Watch Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoursesPage;