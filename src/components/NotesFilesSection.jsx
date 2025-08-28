import React, { useState } from "react";

const FilesPage = () => {
  const [selectedSubject, setSelectedSubject] = useState("All");

  const files = [
    { id: 1, name: "Stacks Notes.pdf", subject: "DSA", size: "2 MB" },
    { id: 2, name: "Paging Notes.pdf", subject: "OS", size: "1.5 MB" },
    { id: 3, name: "Normalization.pdf", subject: "DBMS", size: "3 MB" },
    { id: 4, name: "Graph Theory.pdf", subject: "DSA", size: "2.3 MB" },
  ];

  const subjects = ["All", "DSA", "OS", "DBMS"];

  const filteredFiles = selectedSubject === "All"
    ? files
    : files.filter((f) => f.subject === selectedSubject);

  return (
    <div className="p-6 w-full">
      <h2 className="text-2xl font-bold mb-4">📂 Notes & Files</h2>

      {/* Filter Dropdown */}
      <div className="mb-4">
        <label className="mr-2 text-sm font-semibold">Filter by Subject:</label>
        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          className="p-2 border rounded-md text-sm"
        >
          {subjects.map((subj) => (
            <option key={subj} value={subj}>
              {subj}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-700">
              <th className="border p-2">File Name</th>
              <th className="border p-2">Subject</th>
              <th className="border p-2">Size</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredFiles.map((file) => (
              <tr
                key={file.id}
                className="hover:bg-gray-200 dark:hover:bg-gray-800 transition"
              >
                <td className="border p-2">{file.name}</td>
                <td className="border p-2">{file.subject}</td>
                <td className="border p-2">{file.size}</td>
                <td className="border p-2 text-center">
                  <button className="px-3 py-1 text-xs rounded-md bg-blue-500 text-white hover:bg-blue-600">
                    Download
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FilesPage;
