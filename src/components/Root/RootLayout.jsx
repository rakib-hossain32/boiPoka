import React from "react";
import Header from "../Header/Header";
import { Outlet } from "react-router";
import Footer from "../Footer/Footer";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";
import useBooksData from "../Hook/useBooksData";

const RootLayout = () => {

  const {loading} = useBooksData()

  // console.log(loading)

  // console.log(state);

  return (
    <div>
      <Header />
      {loading ? (
        <LoadingSpinner />
      ) : (
        <main className="min-h-[calc(100vh-278px)]">
          <Outlet />
        </main>
      )}

      <Footer />
    </div>
  );
};

export default RootLayout;
