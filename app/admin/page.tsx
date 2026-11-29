import Link from "next/link";
import { redirect } from "next/navigation";
import { formatPrice } from "@/lib/format";
import { isOrderStatus, orderReference, orderStatuses, type OrderStatus } from "@/lib/orders/status";
import { supabaseAuthConfigured } from "@/lib/supabase/config";
import { currentAdmin, userClient } from "@/lib/supabase/server";
import { signOut, updateOrder } from "./actions";

// Always render on request: this page depends on who is signed in.
export const dynamic = "force-dynamic";

type OrderItem = {
  slug: string;
  name: string;
  option: string | null;
  quantity: number;
  unit_price: number | null;
  availability: "made_to_order" | "in_stock";
};
type Order = {
  id: string;
  number: number;
  created_at: string;
  status: OrderStatus;
  customer_name: string | null;
  address: string | null;
  note: string | null;
  items: OrderItem[];
  total: number;
  has_unpriced_items: boolean;
  admin_note: string | null;
};

const PAGE_SIZE = 100;

const statusColour: Record<OrderStatus, string> = {
  new: "text-[#8a5a12]",
  confirmed: "text-espresso",
  making: "text-espresso",
  ready: "text-espresso",
  delivered: "text-[#3f6130]",
  cancelled: "text-danger",
};
const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kabul" });

export default async function OrdersPage({ searchParams }: PageProps<"/admin">) {
  if (!supabaseAuthConfigured) redirect("/admin/login");
  const admin = await currentAdmin();
  if (!admin) redirect("/admin/login");

  const { status: statusParam } = await searchParams;
  const status = isOrderStatus(statusParam) ? statusParam : null;

  const supabase = await userClient();
  let query = supabase.from("orders").select("*").order("created_at", { ascending: false }).limit(PAGE_SIZE);
  if (status) query = query.eq("status", status);
  const { data, error } = await query;
  const orders = (data ?? []) as Order[];

  const tabs = [{ value: null, label: "All" }, ...orderStatuses];

  return (
    <div className="pt-10 pb-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="h2">Orders</h1>
          <p className="text-sm text-espresso-soft">Signed in as {admin.email}</p>
        </div>
        <form action={signOut}>
          <button type="submit" className="btn btn-outline">
            Sign out
          </button>
        </form>
      </div>

      <nav className="my-7 flex gap-x-5 gap-y-1.5 overflow-x-auto border-b border-line pb-0.5" aria-label="Filter by status">
        {tabs.map((t) => (
          <Link
            key={t.value ?? "all"}
            href={t.value ? `/admin?status=${t.value}` : "/admin"}
            aria-current={t.value === status ? "page" : undefined}
            className="-mb-[3px] border-b border-transparent py-2.5 text-[0.8rem] tracking-[0.08em] whitespace-nowrap text-espresso-soft aria-[current=page]:border-espresso aria-[current=page]:font-bold aria-[current=page]:text-espresso"
          >
            {t.label}
          </Link>
        ))}
      </nav>

      {error ? (
        <p className="border-l-2 border-danger bg-danger-soft px-3.5 py-3 text-[0.9rem] text-danger" role="alert">
          Orders could not be loaded ({error.message}). Check that the database setup script has been run.
        </p>
      ) : orders.length === 0 ? (
        <p className="py-10 text-espresso-soft">
          {status ? "No orders with this status." : "No orders yet. They appear here when a customer sends their bag."}
        </p>
      ) : (
        <ol role="list" className="grid gap-4">
          {orders.map((o) => (
            <li key={o.id} className="grid gap-4 border border-line bg-white p-5">
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
                <h2 className="font-display text-[1.6rem] font-medium">{orderReference(o.number)}</h2>
                <span className={`border border-current px-2 py-1 text-[0.6875rem] font-bold tracking-[0.14em] uppercase ${statusColour[o.status]}`}>
                  {orderStatuses.find((s) => s.value === o.status)?.label}
                </span>
                <time dateTime={o.created_at} className="text-sm text-espresso-soft">
                  {dateFormat.format(new Date(o.created_at))}
                </time>
              </div>

              <dl className="flex flex-wrap gap-x-8 gap-y-2 [&_dt]:text-[0.6875rem] [&_dt]:font-bold [&_dt]:tracking-[0.18em] [&_dt]:text-espresso-soft [&_dt]:uppercase">
                <div>
                  <dt>Name</dt>
                  <dd>{o.customer_name || "—"}</dd>
                </div>
                <div>
                  <dt>Address</dt>
                  <dd className="max-w-[40ch] whitespace-pre-line">{o.address || "—"}</dd>
                </div>
                <div>
                  <dt>Total</dt>
                  <dd>
                    {formatPrice(Number(o.total))}
                    {o.has_unpriced_items && " + priced on request"}
                  </dd>
                </div>
              </dl>

              <ul className="border-t border-line [&>li]:flex [&>li]:flex-wrap [&>li]:justify-between [&>li]:gap-x-4 [&>li]:gap-y-1 [&>li]:border-b [&>li]:border-line [&>li]:py-2.5 [&_a]:underline [&_a]:underline-offset-[3px]">
                {o.items.map((it, i) => (
                  <li key={i}>
                    <span>
                      {it.quantity} × <Link href={`/products/${it.slug}`}>{it.name}</Link>
                      {it.option && <span className="text-sm text-espresso-soft"> ({it.option})</span>}
                    </span>
                    <span className="text-sm text-espresso-soft">
                      {it.availability === "made_to_order" ? "Made to order" : "In stock"} ·{" "}
                      {formatPrice(it.unit_price === null ? null : it.unit_price * it.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              {o.note && <p className="text-espresso-soft italic">“{o.note}”</p>}

              <form action={updateOrder} className="grid items-end gap-3 md:grid-cols-[200px_1fr_auto]">
                <input type="hidden" name="id" value={o.id} />
                <div className="field">
                  <label htmlFor={`status-${o.id}`}>Status</label>
                  <select id={`status-${o.id}`} name="status" defaultValue={o.status} className="input">
                    {orderStatuses.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor={`note-${o.id}`}>Private note</label>
                  <input
                    id={`note-${o.id}`}
                    name="admin_note"
                    defaultValue={o.admin_note ?? ""}
                    maxLength={2000}
                    className="input"
                    placeholder="Only you can see this"
                  />
                </div>
                <button type="submit" className="btn btn-outline">
                  Save
                </button>
              </form>
            </li>
          ))}
        </ol>
      )}
      {orders.length === PAGE_SIZE && (
        <p className="text-sm text-espresso-soft">Showing the latest {PAGE_SIZE} orders. Filter by status to see others.</p>
      )}
    </div>
  );
}
