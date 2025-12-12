import { Outlet } from "react-router"
import { Header } from "./common/Header";
import { Footer } from "./common/Footer";

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* texture légère */}
      <div className="pointer-events-none fixed inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 10%, #000 0 1px, transparent 1px), radial-gradient(circle at 70% 80%, #000 0 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <Header/>

      <main className="mx-auto flex-1 w-full">
        <Outlet />
      </main>

      <Footer/>
    </div>
  )
}
