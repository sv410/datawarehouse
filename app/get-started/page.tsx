import Header from "@/components/header"
import Footer from "@/components/footer"
import { ArrowRight, CheckCircle } from "lucide-react"

const steps = [
  { title: "Clone Repository", desc: "Get the complete project with all Terraform modules and Python scripts" },
  { title: "Configure AWS", desc: "Set up AWS credentials and configure your S3 buckets and Redshift cluster" },
  { title: "Deploy Infrastructure", desc: "Run Terraform to provision all AWS resources automatically" },
  { title: "Load Data", desc: "Execute ETL pipelines to load your data into the warehouse" },
  { title: "Run Queries", desc: "Execute analytical queries and start generating insights" },
  { title: "Monitor & Scale", desc: "Use CloudWatch and built-in monitoring to track performance" },
]

export default function GetStartedPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">Get Started in Minutes</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
              Follow these simple steps to deploy your data warehouse
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-secondary">
                    <CheckCircle size={24} className="text-primary-foreground" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    Step {index + 1}: {step.title}
                  </h3>
                  <p className="text-muted-foreground font-medium">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-card border border-border rounded-xl p-8 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">Ready to deploy?</h2>
            <p className="text-muted-foreground mb-6 font-medium">
              Access the complete documentation and code repository
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg hover:shadow-lg transition-all font-semibold group"
            >
              View on GitHub
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
