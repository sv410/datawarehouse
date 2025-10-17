import Link from "next/link"

const queries = [
  {
    title: "Daily Revenue Trends",
    desc: "Aggregate revenue by date with YoY comparison",
    href: "/queries/revenue-trends",
  },
  { title: "Top Customers", desc: "Identify high-value customers by total spend", href: "/queries/top-customers" },
  {
    title: "Product Performance",
    desc: "Analyze sales volume and margins by product",
    href: "/queries/product-performance",
  },
  { title: "Cohort Analysis", desc: "Track customer retention over time", href: "/queries/cohort-analysis" },
  { title: "Geographic Insights", desc: "Revenue distribution across regions", href: "/queries/geographic-insights" },
  { title: "Percentile Analysis", desc: "Calculate P50, P95, P99 metrics", href: "/queries/percentile-analysis" },
]

export default function Queries() {
  return (
    <section
      id="queries"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/5"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Analytical Queries</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
            10+ production-ready SQL queries for business intelligence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {queries.map((query, index) => (
            <Link href={query.href} key={index}>
              <div className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 hover:shadow-lg hover:bg-gradient-to-br hover:from-primary/5 hover:to-secondary/5 transition-all duration-300 cursor-pointer h-full">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-bold text-foreground text-lg group-hover:text-primary transition-colors">
                    {query.title}
                  </h3>
                  <div className="w-8 h-8 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center group-hover:from-primary/30 group-hover:to-secondary/30 transition-all">
                    <span className="text-primary font-bold text-sm">{index + 1}</span>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm font-medium">{query.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
