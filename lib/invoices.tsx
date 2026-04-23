import "server-only";

import {
  Document,
  Page,
  StyleSheet,
  Text,
  View,
  renderToBuffer,
} from "@react-pdf/renderer";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { formatKES } from "@/lib/format";
import { getSignedGetUrl, publicUrl, putObject } from "@/lib/r2";

const styles = StyleSheet.create({
  page: {
    padding: 32,
    fontSize: 11,
    color: "#1f2937",
    lineHeight: 1.45,
  },
  header: {
    marginBottom: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#d1d5db",
  },
  brand: {
    fontSize: 20,
    fontWeight: 700,
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: 700,
  },
  grid: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 18,
  },
  column: {
    flex: 1,
  },
  label: {
    fontSize: 9,
    color: "#6b7280",
    textTransform: "uppercase",
    marginBottom: 4,
  },
  value: {
    marginBottom: 3,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 700,
    marginBottom: 8,
  },
  table: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 18,
  },
  row: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  headerRow: {
    backgroundColor: "#f3f4f6",
    fontWeight: 700,
  },
  cellTitle: {
    flex: 1.9,
    padding: 8,
  },
  cellQty: {
    flex: 0.5,
    padding: 8,
    textAlign: "center",
  },
  cellPrice: {
    flex: 0.8,
    padding: 8,
    textAlign: "right",
  },
  totals: {
    alignItems: "flex-end",
    gap: 4,
  },
  totalLine: {
    flexDirection: "row",
    gap: 12,
  },
  totalLabel: {
    width: 80,
    textAlign: "right",
    color: "#6b7280",
  },
  totalValue: {
    width: 110,
    textAlign: "right",
    fontWeight: 700,
  },
  footer: {
    marginTop: 24,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    fontSize: 10,
    color: "#6b7280",
  },
});

type InvoiceOrder = Prisma.OrderGetPayload<{
  include: {
    user: true;
    items: {
      include: {
        product: true;
        course: true;
      };
    };
    payments: {
      orderBy: {
        createdAt: "desc";
      };
      take: 1;
    };
    invoice: true;
  };
}>;

function invoiceNumber(orderNumber: string) {
  return `INV-${orderNumber}`;
}

function invoicePdfKey(orderNumber: string) {
  return `invoices/${orderNumber}.pdf`;
}

function InvoiceDocument({ order }: { order: InvoiceOrder }) {
  const latestPayment = order.payments[0] ?? null;
  const shipping = (order.shippingAddress ?? {}) as Record<string, string | null>;

  return (
    <Document
      title={`Invoice ${invoiceNumber(order.number)}`}
      author="Jamii Products"
      subject={`Order invoice for ${order.number}`}
      creator="Jamii Products"
      producer="Jamii Products"
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.brand}>Jamii Products</Text>
          <Text style={styles.title}>Invoice {invoiceNumber(order.number)}</Text>
          <Text>Order: {order.number}</Text>
          <Text>Issued: {new Date().toLocaleString("en-KE")}</Text>
        </View>

        <View style={styles.grid}>
          <View style={styles.column}>
            <Text style={styles.label}>Bill To</Text>
            <Text style={styles.value}>{order.user.name ?? "Customer"}</Text>
            <Text style={styles.value}>{order.user.email}</Text>
            <Text style={styles.value}>{shipping.phone ?? order.user.phone ?? "Phone not provided"}</Text>
          </View>
          <View style={styles.column}>
            <Text style={styles.label}>Order Summary</Text>
            <Text style={styles.value}>Type: {order.kind}</Text>
            <Text style={styles.value}>Status: {order.status}</Text>
            <Text style={styles.value}>
              Payment: {latestPayment?.displayName ?? "Pending"}
            </Text>
            {latestPayment?.gatewayReceipt ? (
              <Text style={styles.value}>Reference: {latestPayment.gatewayReceipt}</Text>
            ) : null}
          </View>
        </View>

        <Text style={styles.sectionTitle}>Purchased Items</Text>
        <View style={styles.table}>
          <View style={[styles.row, styles.headerRow]}>
            <Text style={styles.cellTitle}>Item</Text>
            <Text style={styles.cellQty}>Qty</Text>
            <Text style={styles.cellPrice}>Unit price</Text>
          </View>
          {order.items.map((item, index) => (
            <View
              key={item.id}
              style={
                index === order.items.length - 1
                  ? [styles.row, { borderBottomWidth: 0 }]
                  : styles.row
              }
            >
              <Text style={styles.cellTitle}>{item.titleAtPurchase}</Text>
              <Text style={styles.cellQty}>{item.qty}</Text>
              <Text style={styles.cellPrice}>{formatKES(item.priceAtPurchase)}</Text>
            </View>
          ))}
        </View>

        <View style={styles.totals}>
          <View style={styles.totalLine}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatKES(order.totalKES)}</Text>
          </View>
        </View>

        {order.kind === "SHOP" ? (
          <View style={{ marginTop: 20 }}>
            <Text style={styles.sectionTitle}>Shipping</Text>
            <Text>Recipient: {shipping.fullName ?? order.user.name ?? "Not provided"}</Text>
            <Text>Address: {shipping.address ?? "Not provided"}</Text>
            <Text>City: {shipping.city ?? "Not provided"}</Text>
            {shipping.notes ? <Text>Notes: {shipping.notes}</Text> : null}
          </View>
        ) : null}

        <Text style={styles.footer}>
          This invoice reflects the purchase snapshot captured at checkout. Contact Jamii Products
          support if you need help with this order.
        </Text>
      </Page>
    </Document>
  );
}

async function renderInvoicePdf(order: InvoiceOrder) {
  return renderToBuffer(<InvoiceDocument order={order} />);
}

export async function ensureInvoiceForOrder(orderId: string) {
  const order = await db.order.findUnique({
    where: { id: orderId },
    include: {
      user: true,
      items: {
        include: {
          product: true,
          course: true,
        },
      },
      payments: {
        orderBy: { createdAt: "desc" },
        take: 1,
      },
      invoice: true,
    },
  });

  if (!order || order.status !== "PAID") return null;
  if (order.invoice) return order.invoice;

  const pdfBuffer = await renderInvoicePdf(order);
  const pdfKey = invoicePdfKey(order.number);

  await putObject(pdfKey, pdfBuffer, "application/pdf");

  return db.invoice.upsert({
    where: { orderId: order.id },
    update: {
      number: invoiceNumber(order.number),
      pdfR2Key: pdfKey,
    },
    create: {
      orderId: order.id,
      number: invoiceNumber(order.number),
      pdfR2Key: pdfKey,
    },
  });
}

export async function getInvoiceDownloadUrl(pdfR2Key: string) {
  const directUrl = publicUrl(pdfR2Key);
  if (directUrl) return directUrl;

  try {
    return await getSignedGetUrl(pdfR2Key, 60 * 15);
  } catch {
    return null;
  }
}
