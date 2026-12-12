import Home from "./components/Home";
import Register from "./components/Register";
import Login from "./components/Login";
import Feed from "./components/Feed";
import UserPage from "./components/UserPage";
import PostPage from "./components/PostPage";
import PostEditor from "./components/PostEditor";

const routes = [
  {
    path: "/",
    children: [
      { index: true, Component: Home },
      {
        path: "auth",
        children: [
          {
            path: "register",
            Component: Register,
          },
          {
            path: "login",
            Component: Login,
          },
        ],
      },
      {
        path: "feed",
        Component: Feed,
      },
      {
        path: "users/:id",
        Component: UserPage,
      },
      {
        path: "posts/:id",
        Component: PostPage,
      },
      {
        path: "posts/:id/edit",
        Component: PostEditor,
      },
    ],
  },
];

export default routes;
