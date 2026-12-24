import { buildReceipt, formatRupees, orderTotalPaise, type PriceSplit } from "@/lib/receipt";

type Props = { split: PriceSplit; kg: number; crop?: string; className?: string };

/** The pink copy from a market bill book, with every share written on it. */
export function Bill({ split, kg, crop = "Tomatoes", className = "" }: Props) {
  const { lines, totalPaise } = buildReceipt(split);
  return (
    <div className={`bill ${className}`}>
      <table>
        <caption>
          <span className="bill-crop">{crop}</span>
          <span>Example bill for 1 kg</span>
        </caption>
        <tbody>
          {lines.map((line) => (
            <tr key={line.role}>
              <th scope="row">{line.label}</th>
              <td>{formatRupees(line.paise)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Buyer pays</th>
            <td>{formatRupees(totalPaise)}</td>
          </tr>
          <tr className="bill-order">
            <th scope="row">{kg} kg order</th>
            <td>{formatRupees(orderTotalPaise(totalPaise, kg))}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
