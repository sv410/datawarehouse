import { ArrowRight } from "lucide-react"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10 -z-10" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-secondary/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-secondary/20 rounded-full border border-secondary/50 backdrop-blur">
              <span className="text-sm font-semibold text-primary">Cloud-Based Data Warehouse</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight text-balance">
              Enterprise-Grade Data Warehouse on AWS
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg font-medium">
              End-to-end cloud infrastructure with Terraform IaC, automated ETL pipelines, and powerful analytics. Built
              for scale, optimized for cost.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/get-started"
                className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg hover:shadow-lg transition-all font-semibold flex items-center justify-center gap-2 group"
              >
                Explore Project
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/documentation"
                className="px-8 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/5 transition-colors font-semibold"
              >
                View Documentation
              </Link>
            </div>
          </div>

          <div className="relative h-96 md:h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl blur-3xl" />
            <div className="relative bg-card border border-border rounded-2xl p-8 h-full flex flex-col justify-center items-center space-y-4 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-lg flex items-center justify-center">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-md" />
              </div>
              <p className="text-center text-muted-foreground font-medium">AWS Data Warehouse Architecture</p>
              <div className="flex gap-2 mt-4">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <div className="w-2 h-2 bg-secondary rounded-full" />
                <div className="w-2 h-2 bg-accent rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
