import { Database, Zap, Shield, BarChart3, GitBranch, Code2 } from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: Database,
    title: "S3 + Redshift",
    description: "Scalable storage with AWS S3 and high-performance Redshift data warehouse",
    href: "/features/storage",
  },
  {
    icon: Zap,
    title: "Automated ETL",
    description: "Python-based ETL pipelines with data validation and transformation",
    href: "/features/etl",
  },
  {
    icon: Shield,
    title: "Security First",
    description: "IAM roles, RLS policies, and encrypted data at rest and in transit",
    href: "/features/security",
  },
  {
    icon: BarChart3,
    title: "Analytics Ready",
    description: "10+ analytical SQL queries with aggregations and window functions",
    href: "/features/analytics",
  },
  {
    icon: GitBranch,
    title: "CI/CD Pipeline",
    description: "GitHub Actions automation for testing, deployment, and data loading",
    href: "/features/cicd",
  },
  {
    icon: Code2,
    title: "Infrastructure as Code",
    description: "Terraform modules for reproducible, version-controlled infrastructure",
    href: "/features/iac",
  },
]

export default function Features() {
  return (
    <section
      id="features"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary/5 to-background"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Complete Data Warehouse Solution
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
            Everything you need to build, deploy, and manage an enterprise-grade data warehouse
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Link href={feature.href} key={index}>
                <div className="group p-8 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-lg hover:bg-gradient-to-br hover:from-primary/5 hover:to-secondary/5 transition-all duration-300 cursor-pointer h-full">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center mb-4 group-hover:from-primary/30 group-hover:to-secondary/30 transition-colors">
                    <Icon size={24} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed font-medium">{feature.description}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
