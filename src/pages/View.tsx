import { ChartAreaDefault } from "@/features/Chart/area-chart-card";
import { ChartPieSimple } from "@/features/Chart/pie-chart-card";
import { Card, CardContent } from "@/components/ui/card";

export default function View() {
  return (
    <Card className="w-full max-w-4xl mx-auto shadow-lg">
      <CardContent className="space-y-6">
        <div className="flex flex-col gap-4">
          <ChartPieSimple />
          <ChartAreaDefault />
        </div>
      </CardContent>
    </Card>
  );
}
