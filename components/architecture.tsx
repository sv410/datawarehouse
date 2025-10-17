import { ArrowRight } from "lucide-react"
import Link from "next/link"

export default function Architecture() {
  return (
    <section
      id="architecture"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-primary/5"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">System Architecture</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
            End-to-end data flow from ingestion to analytics
          </p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-lg hover:shadow-xl transition-shadow">
          <div className="space-y-8">
            {/* Data Flow Steps */}
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { step: "1", title: "Data Ingestion", desc: "Upload CSV/Parquet to S3" },
                { step: "2", title: "ETL Processing", desc: "Python validation & transform" },
                { step: "3", title: "Redshift Load", desc: "COPY data into warehouse" },
                { step: "4", title: "Analytics", desc: "Run SQL queries & reports" },
              ].map((item, index) => (
                <div key={index} className="relative">
                  <div className="bg-gradient-to-br from-primary/15 to-secondary/15 rounded-lg p-6 text-center hover:from-primary/25 hover:to-secondary/25 transition-all">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-3 font-bold shadow-md">
                      {item.step}
                    </div>
                    <h4 className="font-bold text-foreground mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground font-medium">{item.desc}</p>
                  </div>
                  {index < 3 && (
                    <div className="hidden md:flex absolute -right-2 top-1/2 -translate-y-1/2 z-10">
                      <ArrowRight className="text-primary" size={24} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Architecture Diagram */}
            <div className="mt-12 pt-8 border-t border-border">
              <div className="grid md:grid-cols-3 gap-8">
                <Link href="/architecture/storage" className="group">
                  <div className="space-y-4 cursor-pointer">
                    <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">
                      Storage Layer
                    </h4>
                    <div className="space-y-2">
                      <div className="p-3 bg-gradient-to-br from-secondary/20 to-secondary/10 rounded-lg text-sm text-foreground font-medium group-hover:from-secondary/30 group-hover:to-secondary/20 transition-all">
                        AWS S3 Buckets
                      </div>
                      <div className="text-xs text-muted-foreground">/raw, /staging, /processed</div>
                    </div>
                  </div>
                </Link>

                <Link href="/architecture/compute" className="group">
                  <div className="space-y-4 cursor-pointer">
                    <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">
                      Compute Layer
                    </h4>
                    <div className="space-y-2">
                      <div className="p-3 bg-gradient-to-br from-accent/20 to-accent/10 rounded-lg text-sm text-foreground font-medium group-hover:from-accent/30 group-hover:to-accent/20 transition-all">
                        Redshift Serverless
                      </div>
                      <div className="text-xs text-muted-foreground">High-performance analytics</div>
                    </div>
                  </div>
                </Link>

                <Link href="/architecture/automation" className="group">
                  <div className="space-y-4 cursor-pointer">
                    <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">Automation</h4>
                    <div className="space-y-2">
                      <div className="p-3 bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg text-sm text-foreground font-medium group-hover:from-primary/30 group-hover:to-primary/20 transition-all">
                        GitHub Actions + Terraform
                      </div>
                      <div className="text-xs text-muted-foreground">CI/CD & IaC</div>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
