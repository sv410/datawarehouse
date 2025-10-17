import Header from "@/components/header"
import Footer from "@/components/footer"
import { BookOpen, Code2, Settings, Database } from "lucide-react"

const docs = [
  { icon: BookOpen, title: "Getting Started", desc: "Quick start guide and setup instructions" },
  { icon: Code2, title: "API Reference", desc: "Complete API documentation and examples" },
  { icon: Settings, title: "Configuration", desc: "Detailed configuration and customization guide" },
  { icon: Database, title: "Database Schema", desc: "Complete database schema and relationships" },
]

export default function DocumentationPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">Documentation</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
              Comprehensive guides and references for your data warehouse
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {docs.map((doc, index) => {
              const Icon = doc.icon
              return (
                <div
                  key={index}
                  className="p-8 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center mb-4">
                    <Icon size={24} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{doc.title}</h3>
                  <p className="text-muted-foreground font-medium">{doc.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
