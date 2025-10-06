import { createBrowserRouter } from "react-router";
import App from "../App";
import RootLayout from "../components/Root/RootLayout";
import Home from "../pages/Home/Home";
import ListedBooks from "../pages/ListedBooks/ListedBooks";
import PagesToRead from "../pages/PagesToRead/PagesToRead";
import axios from "axios";
import LoadingSpinner from "../components/LoadingSpinner/LoadingSpinner";
import BookDetails from "../pages/BookDetails/BookDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <h1>Page Not Fount : 404</h1>,
    hydrateFallbackElement: <LoadingSpinner />,
    children: [
      {
        index: true,
        loader: () =>
          axios(
            "https://raw.githubusercontent.com/ProgrammingHero1/boi-poka-Book-Vibe-Resources/refs/heads/main/data/booksData.json"
          ),
        Component: Home,
      },
      {
        path: "listed-books",
        Component: ListedBooks,
      },
      {
        path: "pages-to-read",
        Component: PagesToRead,
      },
      {
        path: "/book-details/:id",
        Component: BookDetails,
      },
    ],
  },
]);
