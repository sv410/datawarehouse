import { ArrowRight, Github } from "lucide-react"
import Link from "next/link"

export default function CTA() {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
          Ready to Build Your Data Warehouse?
        </h2>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed font-medium">
          Get started with our complete end-to-end solution. Includes Terraform IaC, Python ETL automation, CI/CD
          pipelines, and comprehensive documentation.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link
            href="/get-started"
            className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg hover:shadow-lg transition-all font-semibold flex items-center justify-center gap-2 group"
          >
            Get Started Now
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/5 transition-colors font-semibold flex items-center justify-center gap-2"
          >
            <Github size={20} />
            View on GitHub
          </a>
        </div>

        <div className="pt-8 border-t border-border mt-12">
          <p className="text-sm text-muted-foreground mb-4 font-medium">
            Trusted by data engineers and cloud architects
          </p>
          <div className="flex justify-center gap-8 flex-wrap">
            {["AWS", "Terraform", "Python", "PostgreSQL"].map((tech) => (
              <div
                key={tech}
                className="px-4 py-2 bg-card border border-border rounded-lg text-sm text-foreground font-medium hover:border-primary/50 transition-colors"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
