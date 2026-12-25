-- Invented pairs of consecutive periods. Assume no transfers, returns or losses.
WITH stock(shop, period, delivered, closing) AS (
  VALUES ('A', 0, NULL, 15), ('A', 1, 90, 5),
         ('B', 0, NULL, 15), ('B', 1, 90, 25),
         ('C', 1, 90, 25), ('C', 3, 90, 20)
), pairs AS (
  SELECT *, lag(period) OVER w AS prior_period, lag(closing) OVER w AS opening
  FROM stock
  WINDOW w AS (PARTITION BY shop ORDER BY period)
)
SELECT shop, period, delivered,
       CASE WHEN prior_period = period - 1 THEN opening + delivered - closing END AS implied_sales
FROM pairs
WHERE delivered IS NOT NULL
ORDER BY shop, period;
