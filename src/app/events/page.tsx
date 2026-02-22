import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Users } from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";
import { ja } from "date-fns/locale";

async function getEventsData() {
  const allVisits = await prisma.eventVisit.findMany({
    orderBy: { eventDate: "desc" },
    include: {
      owner: {
        select: { id: true, name: true },
      },
    },
  });

  // Group by eventName + eventDate combination
  const eventMap = new Map<
    string,
    {
      eventName: string;
      eventDate: Date;
      visitors: { id: number; name: string }[];
    }
  >();

  for (const visit of allVisits) {
    const key = `${visit.eventName}__${visit.eventDate.toISOString()}`;
    if (!eventMap.has(key)) {
      eventMap.set(key, {
        eventName: visit.eventName,
        eventDate: visit.eventDate,
        visitors: [],
      });
    }
    eventMap.get(key)!.visitors.push(visit.owner);
  }

  // Sort by eventDate descending
  const events = Array.from(eventMap.values()).sort(
    (a, b) => b.eventDate.getTime() - a.eventDate.getTime()
  );

  return events;
}

export default async function EventsPage() {
  const events = await getEventsData();

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
            <CalendarDays className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">イベント一覧</h1>
        </div>
        <p className="text-gray-500 ml-13 mt-1">
          全 <span className="font-bold text-amber-600">{events.length}</span> 件のイベント
        </p>
      </div>

      {events.length === 0 ? (
        <Card className="border-2 border-dashed border-amber-200">
          <CardContent className="py-16 text-center">
            <CalendarDays className="w-12 h-12 text-amber-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">イベント記録がありません</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {events.map((event, index) => {
            const shownVisitors = event.visitors.slice(0, 3);
            const extraCount = event.visitors.length - 3;

            return (
              <Card
                key={index}
                className="border border-amber-100 hover:border-amber-300 transition-colors hover:shadow-md"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-xl text-gray-900 mb-1">
                        {event.eventName}
                      </CardTitle>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <CalendarDays className="w-4 h-4 text-amber-500" />
                        <span>
                          {format(new Date(event.eventDate), "yyyy年M月d日（EEEE）", {
                            locale: ja,
                          })}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 shrink-0">
                      <Users className="w-4 h-4 text-amber-600" />
                      <span className="text-amber-800 font-bold text-lg">
                        {event.visitors.length}
                      </span>
                      <span className="text-amber-600 text-sm">参加者</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm text-gray-500 mr-1">参加者:</span>
                    {shownVisitors.map((visitor) => (
                      <Link
                        key={visitor.id}
                        href={`/customers/${visitor.id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-full text-sm font-medium transition-colors"
                      >
                        <span className="w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {visitor.name.charAt(0)}
                        </span>
                        {visitor.name}
                      </Link>
                    ))}
                    {extraCount > 0 && (
                      <Badge className="bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200">
                        +{extraCount}人
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
