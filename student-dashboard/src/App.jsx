import React from 'react';
import Welcome from './Welcome';

function App() {
  const students = [
    { name: 'Deepak', course: 'Computer Science', grade: 'A', age: 20 },
    { name: 'Anita', course: 'Mathematics', grade: 'B+', age: 21 },
    { name: 'Rahul', course: 'Physics', grade: 'A-', age: 22 }
  ];

  return (
    <div>
      {students.map((student) => (
        <Welcome
          key={student.name}
          name={student.name}
          course={student.course}
          grade={student.grade}
          age={student.age}
        />
      ))}
    </div>
  );
}


export default App;
