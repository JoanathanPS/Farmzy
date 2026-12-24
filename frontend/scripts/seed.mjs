// Fills an empty database with the example market. Safe to run twice: it stops if the examples are there.
import pg from "pg";

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
const q = (text, values) => client.query(text, values);

if ((await q("select 1 from places limit 1")).rowCount) {
  console.log("The examples are already there.");
} else {
  await q("begin");
  const farms = [
    [1, "meenas-farm", "Meena’s farm", "near Madurantakam", "Two acres of vegetables. Picked in the morning, ready at the gate by eight.", ["tomato", "brinjal", "okra"], "At the gate, next to the water tank"],
    [2, "selvams-farm", "Selvam’s farm", "near Uthiramerur", "Tomatoes and onions, and a small truck of our own.", ["tomato", "onion"], "At the Uthiramerur market on Tuesdays"],
    [3, "rani-and-sons", "Rani and sons", "near Walajabad", "Bananas all year, vegetables after the rains.", ["banana", "tomato", "okra"], "At the farm, before ten in the morning"],
  ];
  for (const f of farms) {
    await q("insert into places (id, slug, name, town, about, crops, meet_at) values ($1,$2,$3,$4,$5,$6,$7)", f);
  }

  // crop, town, km, days, farmer price, transport, [buyer, kg][], [place, kg, where, helper paise][]
  const orders = [
    ["tomato", "Chengalpattu", 18, 3, 2400, 500, [["Hostel", 40], ["Hotel", 120], ["Shop", 25]], [[2, 60, "market", 200], [3, 35, "farm", 0]]],
    ["brinjal", "Chengalpattu", 18, 4, 2600, 500, [["School", 30], ["Hostel", 35]], []],
    ["onion", "Tambaram", 35, 5, 2800, 700, [["Hotel", 90], ["Caterer", 110], ["Shop", 40]], [[2, 150, "phone", 300]]],
    ["okra", "Kanchipuram", 42, 2, 3200, 800, [["Hotel", 20], ["Hostel", 25]], [[3, 20, "farm", 0]]],
    ["banana", "Tambaram", 35, 6, 3000, 700, [["School", 60], ["Shop", 45]], [[3, 105, "farm", 150]]],
  ];
  for (const [crop, town, km, days, price, transport, parts, offers] of orders) {
    const demand = (
      await q(
        "insert into demands (crop, town, km, need_in_days, price_paise, transport_paise) values ($1,$2,$3,$4,$5,$6) returning id",
        [crop, town, km, days, price, transport],
      )
    ).rows[0].id;
    for (const [buyer, kg] of parts) await q("insert into demand_parts (demand_id, buyer, kg) values ($1,$2,$3)", [demand, buyer, kg]);
    for (const [place, kg, where, helper] of offers) {
      const offer = (
        await q("insert into offers (demand_id, place_id, kg, status) values ($1,$2,$3,'agreed') returning id", [demand, place, kg])
      ).rows[0].id;
      await q('insert into meets (offer_id, "where", farmer_ok, buyer_ok) values ($1,$2,true,true)', [offer, where]);
      for (const [role, paise] of [["farmer", price], ["transport", transport], ["helper", helper], ["farmzy", 50]]) {
        if (paise) await q("insert into receipt_lines (offer_id, role, paise) values ($1,$2,$3)", [offer, role, paise]);
      }
    }
  }

  for (const row of [
    [2, "tomato", 28, 1400, 10],
    [3, "banana", 40, 1800, 20],
    [1, "brinjal", 12, 1500, 30],
  ]) {
    await q("insert into leftovers (place_id, crop, kg, price_paise, sell_in_hours) values ($1,$2,$3,$4,$5)", row);
  }
  await q("commit");
  console.log("Added the example market.");
}
await client.end();
