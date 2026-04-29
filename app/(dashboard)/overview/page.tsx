import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function OverviewPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
        <Button>Download Report</Button>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Revenue", value: "$45,231.89", change: "+20.1% from last month" },
          { label: "Subscriptions", value: "+2350", change: "+180.1% from last month" },
          { label: "Sales", value: "+12,234", change: "+19% from last month" },
          { label: "Active Now", value: "+573", change: "+201 since last hour" },
        ].map((stat, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              You made 265 sales this month.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {[1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="flex items-center">
                  <div className="h-9 w-9 rounded-full bg-muted border border-border" />
                  <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">User updated profile</p>
                    <p className="text-sm text-muted-foreground">
                      2 minutes ago
                    </p>
                  </div>
                  <div className="ml-auto font-medium">+$1,999.00</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
            <CardDescription>
              Performance over the last 30 days.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
             <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                   <span>Project Alpha</span>
                   <span className="font-medium">65%</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                   <div className="h-full bg-primary w-[65%]" />
                </div>
             </div>
             <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                   <span>Project Beta</span>
                   <span className="font-medium">42%</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                   <div className="h-full bg-primary w-[42%]" />
                </div>
             </div>
             <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                   <span>Project Gamma</span>
                   <span className="font-medium">88%</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                   <div className="h-full bg-primary w-[88%]" />
                </div>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
