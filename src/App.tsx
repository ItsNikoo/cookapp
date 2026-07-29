import Header from './components/Header'
import Layout from "./components/Layout";
import {useState} from "react";
import QueryInput from "./components/QueryInput";
import RecipesGrid from "./components/RecipesGrid";

function App() {
  const [, setQuery] = useState("");
  return (
    <Layout>
      <Header/>
      <QueryInput setQuery={setQuery}/>
      <RecipesGrid/>
    </Layout>
  )
}

export default App
