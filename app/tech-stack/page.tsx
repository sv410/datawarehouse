import Header from "@/components/header"
import Footer from "@/components/footer"

const technologies = [
  { category: "Infrastructure", items: ["Terraform", "AWS S3", "Redshift Serverless", "IAM", "VPC", "CloudWatch"] },
  { category: "ETL & Processing", items: ["Python 3.10+", "boto3", "psycopg2", "pandas", "NumPy", "Apache Airflow"] },
  { category: "Testing & CI/CD", items: ["pytest", "GitHub Actions", "Docker", "SQL", "Great Expectations", "dbt"] },
  {
    category: "Documentation",
    items: ["Markdown", "ASCII Diagrams", "Runbooks", "Examples", "API Docs", "Architecture Diagrams"],
  },
]

export default function TechStackPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">Technology Stack</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
              Modern tools and frameworks powering our data warehouse
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="p-6 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-lg transition-all"
              >
                <h3 className="font-bold text-foreground mb-4 text-lg">{tech.category}</h3>
                <ul className="space-y-3">
                  {tech.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center gap-2 text-muted-foreground font-medium">
                      <div className="w-1.5 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
