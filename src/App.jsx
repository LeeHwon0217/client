import React from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import "./App.css";
import AllPosts from "./pages/AllPosts";
import MyPosts from "./pages/MyPosts";

function App({ postService }) {
  const history = useNavigate();

  const onAllPosts = () => {
    history.push("/");
  };

  // const onMyPosts = () => {
  //   // history.push(`/${user.userid}`);
  // };

  const onLogOut = () => {
    if (window.confirm("로그아웃을 하시겠습니까?")) {
      history.push("/");
    }
  };

  return (
    <>
      <div className="app">
        <Header
          // userid={user.userid}
          onLogOut={onLogOut}
          onAllPosts={onAllPosts}
          // onMyPosts={onMyPosts}
        ></Header>
        <Routes>
          (
          <>
            <Route
              exact
              path="/"
              element={<AllPosts postService={postService} />}
            ></Route>
            <Route
              exact
              path="/:userid"
              element={<MyPosts postService={postService} />}
            ></Route>
          </>
          )
        </Routes>
      </div>
    </>
  );
}

export default App;
