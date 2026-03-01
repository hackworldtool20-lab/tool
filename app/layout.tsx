import "./globals.css"
import Sidebar from "./components/Sidebar"
import Topbar from "./components/Topbar"
import Providers from "./providers"

export const metadata = {
  title: "Dashboard App",
  description: "Custom Dashboard",
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <Providers>
          <div className="flex">
            <Sidebar />
            <div className="flex-1">
              <Topbar />
              <main className="p-4">{children}</main>
            </div>
          </div>
        </Providers>
      </body>
    </html>
  )
}