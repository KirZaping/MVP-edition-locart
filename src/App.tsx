import { Route, Routes } from "react-router"
import { Layout } from "./components/Layout"
import { Home } from "./pages/Home"
import { Manuscripts } from "./pages/Manuscripts"
import { Editor } from "./pages/Editor"
import { About } from "./pages/About"

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/manuscrits" element={<Manuscripts />} />
        <Route path="/editeur" element={<Editor />} />
        <Route path="/a-propos" element={<About />} />
      </Route>
    </Routes>
  )
}
