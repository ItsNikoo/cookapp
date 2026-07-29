import Layout from "./components/Layout";
import {Route, Routes} from "react-router";
import HomePage from "./pages/HomePage.tsx";
import BreakfastsPage from "./pages/BreakfastsPage.tsx";
import Footer from "./components/Footer";
import LunchesPage from "./pages/LunchesPage.tsx";
import DinnersPage from "./pages/DinnersPage.tsx";
import DessertsPage from "./pages/DessertsPage.tsx";
import Index from "./pages/RecipeDetailPage";

function App() {

  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage/>}/>
          <Route path="/breakfasts" element={<BreakfastsPage/>}/>
          <Route path={"/breakfast/:id"} element={<Index/>}/>
          <Route path={"/lunches"} element={<LunchesPage/>}/>
          <Route path={"/lunch/:id"} element={<Index/>}/>
          <Route path={"/dinners"} element={<DinnersPage/>}/>
          <Route path={"/dinner/:id"} element={<Index/>}/>
          <Route path={"/desserts"} element={<DessertsPage/>}/>
          <Route path={"/dessert/:id"} element={<Index/>}/>
        </Routes>
      </Layout>
      <Footer/>
    </>
  )
}

export default App
