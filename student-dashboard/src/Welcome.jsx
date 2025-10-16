import React from 'react';

function Welcome({ name, course, grade, age }) {
  return (
    <div style={{ marginBottom: '15px' }}>
      <h2>Welcome, {name}!</h2>
      <p>Course: {course}</p>
      <p>Grade: {grade}</p>
      <p>Age: {age}</p>
      <hr />
    </div>
  );
}

export default Welcome;
