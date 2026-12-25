[← Christian Hansen](../README.md) · Economics

# What can cigarette deliveries tell us about smoking in France?

My extended essay examines legal cigarette deliveries to tobacconists in continental France around the March 2018 excise increase.

## Where the observation ends

A supplier delivers cigarettes to a shop. A customer buys a pack. Someone smokes a cigarette. These are three different events, and the delivery series records the first one.

```text
Supplier → Tobacconist → Buyer → Consumption
         ↑
   Delivery recorded
```

Suppose a shop receives 90 packs and sells 100, drawing 10 from existing stock. A second shop receives the same 90 and sells only 80, adding 10 to its stock. Their delivery records look identical. These are invented numbers to illustrate the accounting.

## Reading a change around the tax increase

Inventory timing can separate deliveries from sales. Cross-border purchases can separate domestic sales from consumption. Even if all three measures moved together, a before-and-after comparison would still need a credible estimate of what would have happened without the tax change.

This note explains a measurement choice. The underlying essay and data remain private.

[Run the SQLite example](../examples/README.md) · [Inspect the query](../examples/inventory/stock.sql)
