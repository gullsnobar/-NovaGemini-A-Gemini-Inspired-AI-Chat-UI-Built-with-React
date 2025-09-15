import React from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import Main from './components/Main/Main';
import ContextProvider from './context/ContextProvider'; //  Import it

const App = () => {
  return (
    <ContextProvider> {/*  Wrap everything here */}
      <Sidebar />
      <Main />
    </ContextProvider>
  );
};

export default App;
