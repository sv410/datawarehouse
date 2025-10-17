import Header from "@/components/header"
import Footer from "@/components/footer"

export default function ArchitecturePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">System Architecture</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
              Deep dive into our enterprise data warehouse architecture
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-card border border-border rounded-xl">
              <h3 className="text-2xl font-bold text-foreground mb-4">Storage Layer</h3>
              <p className="text-muted-foreground mb-4 font-medium">AWS S3 provides scalable, durable object storage</p>
              <ul className="space-y-2 text-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  Raw data ingestion
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  Staging area
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  Processed data
                </li>
              </ul>
            </div>

            <div className="p-8 bg-card border border-border rounded-xl">
              <h3 className="text-2xl font-bold text-foreground mb-4">Compute Layer</h3>
              <p className="text-muted-foreground mb-4 font-medium">
                Redshift Serverless for high-performance analytics
              </p>
              <ul className="space-y-2 text-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full" />
                  Auto-scaling compute
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full" />
                  Petabyte-scale queries
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full" />
                  Real-time analytics
                </li>
              </ul>
            </div>

            <div className="p-8 bg-card border border-border rounded-xl">
              <h3 className="text-2xl font-bold text-foreground mb-4">Automation</h3>
              <p className="text-muted-foreground mb-4 font-medium">GitHub Actions and Terraform for IaC</p>
              <ul className="space-y-2 text-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                  CI/CD pipelines
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                  Infrastructure versioning
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                  Automated deployments
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
