import type { Offer } from "@/lib/market";
import { buildReceipt, formatRupees, orderTotalPaise } from "@/lib/receipt";

/** Every share, per kg and for the whole load. */
export function OpenBill({ offer }: { offer: Offer }) {
  const { lines, totalPaise } = buildReceipt(offer.split);
  const shown = lines.filter((line) => line.paise > 0);
  return (
    <table className="open-bill">
      <caption>The bill for {offer.kg} kg</caption>
      <thead>
        <tr>
          <th scope="col">Who gets it</th>
          <th scope="col">1 kg</th>
          <th scope="col">{offer.kg} kg</th>
        </tr>
      </thead>
      <tbody>
        {shown.map((line) => (
          <tr key={line.role}>
            <th scope="row">{line.label}</th>
            <td>{formatRupees(line.paise)}</td>
            <td>{formatRupees(orderTotalPaise(line.paise, offer.kg))}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <th scope="row">Buyer pays</th>
          <td>{formatRupees(totalPaise)}</td>
          <td>{formatRupees(orderTotalPaise(totalPaise, offer.kg))}</td>
        </tr>
      </tfoot>
    </table>
  );
}
