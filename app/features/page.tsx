import Header from "@/components/header"
import Footer from "@/components/footer"
import { Database, Zap, Shield, BarChart3, GitBranch, Code2 } from "lucide-react"

const features = [
  {
    icon: Database,
    title: "S3 + Redshift",
    description: "Scalable storage with AWS S3 and high-performance Redshift data warehouse",
    details:
      "Store unlimited data in S3 with automatic tiering and access patterns optimization. Query with Redshift Serverless for instant scaling.",
  },
  {
    icon: Zap,
    title: "Automated ETL",
    description: "Python-based ETL pipelines with data validation and transformation",
    details: "Orchestrate complex data pipelines with built-in error handling, retry logic, and comprehensive logging.",
  },
  {
    icon: Shield,
    title: "Security First",
    description: "IAM roles, RLS policies, and encrypted data at rest and in transit",
    details: "Enterprise-grade security with encryption, VPC isolation, and fine-grained access controls.",
  },
  {
    icon: BarChart3,
    title: "Analytics Ready",
    description: "10+ analytical SQL queries with aggregations and window functions",
    details: "Pre-built queries for common analytics use cases with optimized performance.",
  },
  {
    icon: GitBranch,
    title: "CI/CD Pipeline",
    description: "GitHub Actions automation for testing, deployment, and data loading",
    details: "Automated testing, deployment, and data pipeline orchestration with full audit trails.",
  },
  {
    icon: Code2,
    title: "Infrastructure as Code",
    description: "Terraform modules for reproducible, version-controlled infrastructure",
    details: "Manage all infrastructure as code for consistency, reproducibility, and easy scaling.",
  },
]

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">Complete Feature Set</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
              Everything you need for enterprise-grade data warehousing
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="group p-8 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-lg hover:bg-gradient-to-br hover:from-primary/5 hover:to-secondary/5 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center mb-4 group-hover:from-primary/30 group-hover:to-secondary/30 transition-colors">
                    <Icon size={24} className="text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground mb-4 font-medium">{feature.description}</p>
                  <p className="text-foreground leading-relaxed">{feature.details}</p>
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
