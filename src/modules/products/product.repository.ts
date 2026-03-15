import { pool } from "../../db/pool";

export type ProductFilter = {
  keyword?: string;
  minPrice?: number;
  maxPrice?: number;
  limit: number;
  offset: number;
};

export async function listProducts(filter: ProductFilter) {
  const values: Array<string | number> = [];
  const predicates: string[] = [];

  if (filter.keyword) {
    values.push(`%${filter.keyword}%`);
    predicates.push(`name ILIKE $${values.length}`);
  }

  if (typeof filter.minPrice === "number") {
    values.push(filter.minPrice);
    predicates.push(`price >= $${values.length}`);
  }

  if (typeof filter.maxPrice === "number") {
    values.push(filter.maxPrice);
    predicates.push(`price <= $${values.length}`);
  }

  const whereClause = predicates.length > 0 ? `WHERE ${predicates.join(" AND ")}` : "";

  values.push(filter.limit, filter.offset);
  const limitIdx = values.length - 1;
  const offsetIdx = values.length;

  const dataQuery = `
    SELECT id, name, price, stock, created_at
    FROM products
    ${whereClause}
    ORDER BY created_at DESC
    LIMIT $${limitIdx} OFFSET $${offsetIdx}
  `;

  const countQuery = `
    SELECT COUNT(*)::int AS total
    FROM products
    ${whereClause}
  `;

  const [dataResult, countResult] = await Promise.all([
    pool.query(dataQuery, values),
    pool.query<{ total: number }>(countQuery, values.slice(0, values.length - 2))
  ]);

  return {
    rows: dataResult.rows,
    total: countResult.rows[0]?.total ?? 0
  };
}
