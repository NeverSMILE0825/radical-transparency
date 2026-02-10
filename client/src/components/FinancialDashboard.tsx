import { useTransactionSummary, useTransactions } from "@/hooks/use-transactions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend, AreaChart, Area, XAxis, YAxis, CartesianGrid } from "recharts";
import { format } from "date-fns";
import { ArrowUpRight, ArrowDownRight, TrendingUp, DollarSign, Wallet } from "lucide-react";
import { motion } from "framer-motion";

const COLORS = ['#0ea5e9', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6'];

export function FinancialDashboard() {
  const { data: summary, isLoading: isSummaryLoading } = useTransactionSummary();
  const { data: transactions, isLoading: isTxLoading } = useTransactions();

  if (isSummaryLoading || isTxLoading) {
    return <div className="py-20 text-center">Loading financial data...</div>;
  }

  if (!summary || !transactions) return null;

  const pieData = Object.entries(summary.expensesByCategory).map(([name, value]) => ({ name, value }));
  const GOAL = 100000; // $100k goal

  return (
    <section id="dashboard" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Financial Transparency</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            See exactly where every cent goes. Our ledger is open, automated, and immutable.
          </p>
        </div>

        {/* Top Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Raised</p>
                  <h3 className="text-3xl font-bold text-primary mt-1">
                    ${(summary.totalRaised / 100).toLocaleString()}
                  </h3>
                </div>
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <TrendingUp className="w-6 h-6" />
                </div>
              </div>
              <Progress value={summary.progressPercentage} className="h-2 mb-2" />
              <p className="text-xs text-muted-foreground">
                {summary.progressPercentage.toFixed(1)}% of ${GOAL.toLocaleString()} goal
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Spent</p>
                  <h3 className="text-3xl font-bold text-foreground mt-1">
                    ${(summary.totalSpent / 100).toLocaleString()}
                  </h3>
                </div>
                <div className="p-3 bg-orange-500/10 rounded-xl text-orange-500">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Across {pieData.length} categories
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow bg-gradient-to-br from-white to-green-50/50">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Remaining Funds</p>
                  <h3 className="text-3xl font-bold text-secondary mt-1">
                    ${(summary.remainingFunds / 100).toLocaleString()}
                  </h3>
                </div>
                <div className="p-3 bg-secondary/10 rounded-xl text-secondary">
                  <Wallet className="w-6 h-6" />
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Available for next phase
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts & Ledger Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Pie Chart - Expenses */}
          <Card className="col-span-1 lg:col-span-1 border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle>Expense Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    formatter={(value: number) => `$${(value / 100).toLocaleString()}`}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Transaction Ledger */}
          <Card className="col-span-1 lg:col-span-2 border-border/50 shadow-sm flex flex-col">
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                <span>Recent Ledger Entries</span>
                <span className="text-xs font-normal text-muted-foreground bg-secondary/10 text-secondary px-2 py-1 rounded-full border border-secondary/20">
                  Live Updates
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto max-h-[400px] pr-2 custom-scrollbar">
              <div className="space-y-4">
                {transactions.slice(0, 10).map((tx, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={tx.id} 
                    className="flex items-center justify-between p-4 rounded-xl border border-border/50 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-full ${tx.type === 'in' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                        {tx.type === 'in' ? <ArrowDownRight className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{tx.description}</p>
                        <p className="text-xs text-muted-foreground flex items-center gap-2">
                          <span>{format(new Date(tx.date), "MMM d, yyyy")}</span>
                          <span>•</span>
                          <span className="capitalize">{tx.category}</span>
                          {tx.donorName && (
                            <>
                              <span>•</span>
                              <span>From {tx.isAnonymous ? "Anonymous" : tx.donorName}</span>
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                    <div className={`font-mono font-bold ${tx.type === 'in' ? 'text-green-600' : 'text-foreground'}`}>
                      {tx.type === 'in' ? '+' : '-'}${ (tx.amount / 100).toLocaleString() }
                    </div>
                  </motion.div>
                ))}
                
                {transactions.length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    No transactions recorded yet.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
