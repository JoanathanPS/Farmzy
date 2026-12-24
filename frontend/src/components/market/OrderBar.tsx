import type { Order } from "@/lib/market";

type Labels = { asked: string; supplied: string; left: string };
const EN: Labels = { asked: "Buyers need", supplied: "Farms supply", left: "still needed" };

/** Two bars on one scale: who is asking on top, which farms fill it below. */
export function OrderBar({ order, labels = EN }: { order: Order; labels?: Labels }) {
  const width = (kg: number) => ({ flexGrow: kg });
  return (
    <div className="order-bar">
      <p>
        {labels.asked} <strong>{order.askedKg} kg</strong>
      </p>
      <div className="bar" aria-hidden="true">
        {order.parts.map((p) => (
          <span key={p.id} className={p.mine ? "ask mine" : "ask"} style={width(p.kg)} />
        ))}
      </div>
      <div className="bar" aria-hidden="true">
        {order.offers.map((o) => (
          <span key={o.id} className={o.mine ? "supply mine" : "supply"} style={width(o.kg)} />
        ))}
        {order.leftKg > 0 && <span className="left" style={width(order.leftKg)} />}
      </div>
      <p>
        {labels.supplied} <strong>{order.suppliedKg} kg</strong>
        {order.leftKg > 0 && (
          <span className="order-left">
            {order.leftKg} kg {labels.left}
          </span>
        )}
      </p>
    </div>
  );
}
