import Header from "@/components/header"
import Footer from "@/components/footer"

const queries = [
  {
    title: "Daily Revenue Trends",
    desc: "Aggregate revenue by date with YoY comparison",
    query: "SELECT DATE(order_date), SUM(amount) FROM orders GROUP BY DATE(order_date)",
  },
  {
    title: "Top Customers",
    desc: "Identify high-value customers by total spend",
    query:
      "SELECT customer_id, SUM(amount) as total_spend FROM orders GROUP BY customer_id ORDER BY total_spend DESC LIMIT 10",
  },
  {
    title: "Product Performance",
    desc: "Analyze sales volume and margins by product",
    query: "SELECT product_id, COUNT(*) as sales_count, AVG(margin) FROM orders GROUP BY product_id",
  },
  {
    title: "Cohort Analysis",
    desc: "Track customer retention over time",
    query: "SELECT cohort_month, retention_month, COUNT(*) FROM cohorts GROUP BY cohort_month, retention_month",
  },
  {
    title: "Geographic Insights",
    desc: "Revenue distribution across regions",
    query: "SELECT region, SUM(amount) as revenue FROM orders GROUP BY region ORDER BY revenue DESC",
  },
  {
    title: "Percentile Analysis",
    desc: "Calculate P50, P95, P99 metrics",
    query: "SELECT PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY amount) as p50 FROM orders",
  },
]

export default function QueriesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">Analytical Queries</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
              Production-ready SQL queries for business intelligence
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {queries.map((query, index) => (
              <div
                key={index}
                className="p-8 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-foreground">{query.title}</h3>
                  <div className="w-8 h-8 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center">
                    <span className="text-primary font-bold text-sm">{index + 1}</span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 font-medium">{query.desc}</p>
                <div className="bg-muted/50 rounded-lg p-4 font-mono text-sm text-foreground overflow-x-auto">
                  {query.query}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
