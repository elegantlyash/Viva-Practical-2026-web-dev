import React from 'react';
import Child from './Child';

const Parent = () => {
  return (
    <div>
      <Child name="Rohan" age={20} />
      <Child name="Yash" age={19} />
    </div>
  );
};

export default Parent;