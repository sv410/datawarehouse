import Link from "next/link"

const technologies = [
  {
    category: "Infrastructure",
    items: ["Terraform", "AWS S3", "Redshift Serverless", "IAM"],
    href: "/tech-stack/infrastructure",
  },
  { category: "ETL & Processing", items: ["Python 3.10+", "boto3", "psycopg2", "pandas"], href: "/tech-stack/etl" },
  { category: "Testing & CI/CD", items: ["pytest", "GitHub Actions", "Docker", "SQL"], href: "/tech-stack/cicd" },
  {
    category: "Documentation",
    items: ["Markdown", "ASCII Diagrams", "Runbooks", "Examples"],
    href: "/tech-stack/docs",
  },
]

export default function TechStack() {
  return (
    <section id="tech" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary/5 to-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Technology Stack</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
            Modern tools and frameworks for enterprise data infrastructure
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {technologies.map((tech, index) => (
            <Link href={tech.href} key={index}>
              <div className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 hover:shadow-lg hover:bg-gradient-to-br hover:from-primary/5 hover:to-secondary/5 transition-all duration-300 cursor-pointer h-full">
                <h3 className="font-bold text-foreground mb-4 text-lg group-hover:text-primary transition-colors">
                  {tech.category}
                </h3>
                <ul className="space-y-3">
                  {tech.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center gap-2 text-muted-foreground font-medium">
                      <div className="w-1.5 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
