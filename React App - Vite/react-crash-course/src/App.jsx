import { useState } from 'react';
import MainHeader from "./components/MainHeader";
import PostList from "./components/PostList"

function App() {

  const [modalIsVisible, setModalHandler] = useState(false);

  function hideModalVisibility() {
      setModalHandler(false);
  }

  function showModalVisibility() {
      setModalHandler(true);
  }

  return (
    <>
      <MainHeader onCreatePost={showModalVisibility}/>
      <main>
          <PostList isPosting={modalIsVisible} onStopPosting={hideModalVisibility}/>
      </main>
    </>

  );
}

export default App;
