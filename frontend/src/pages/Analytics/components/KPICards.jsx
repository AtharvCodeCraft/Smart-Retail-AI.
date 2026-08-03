import {
  Brain,
  Activity,
  Package,
  TrendingUp,
} from "lucide-react";

const cards = [
  {
    title: "Predictions",
    value: "1,248",
    icon: Brain,
    color: "text-orange-400",
  },
  {
    title: "Accuracy",
    value: "96%",
    icon: Activity,
    color: "text-green-400",
  },
  {
    title: "Products",
    value: "120",
    icon: Package,
    color: "text-blue-400",
  },
  {
    title: "Growth",
    value: "+18%",
    icon: TrendingUp,
    color: "text-purple-400",
  },
];

export default function KPICards() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between">

              <div>

                <p className="text-slate-400">
                  {card.title}
                </p>

                <h2 className="mt-2 text-3xl font-bold text-white">
                  {card.value}
                </h2>

              </div>

              <Icon
                size={30}
                className={card.color}
              />

            </div>
          </div>
        );
      })}
    </div>
  );
}