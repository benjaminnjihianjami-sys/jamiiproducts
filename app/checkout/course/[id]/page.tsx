import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatKES } from "@/lib/format";
import { CourseCardImage } from "@/components/course/CourseCardImage";
import { getAvailableCheckoutPaymentMethods } from "@/lib/payments";
import { paymentMethodLabel } from "@/lib/payment-config";
import { placeCourseOrderAction } from "./actions";

export default async function CourseCheckoutPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireUser();
  const course = await db.course.findUnique({ where: { id } });
  if (!course || !course.isPublished) notFound();

  const existing = await db.enrollment.findUnique({
    where: { userId_courseId: { userId: user.id, courseId: course.id } },
  });
  if (existing) redirect(`/course/${course.slug}/learn`);
  const paymentMethods = await getAvailableCheckoutPaymentMethods();
  if (paymentMethods.length === 0) {
    throw new Error("No payment methods are currently configured.");
  }

  const place = placeCourseOrderAction.bind(null, course.id);

  return (
    <div className="min-h-screen bg-[--jamii-cream,oklch(0.96_0.025_85)]">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/course" className="font-bold text-xl">
            Jamii <span className="text-primary">Courses</span>
          </Link>
          <Link
            href={`/course/${course.slug}`}
            className="text-sm text-muted-foreground hover:underline"
          >
            ← Back to course
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-10 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">Complete your purchase</h1>
        <form action={place} className="grid lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2 bg-card border rounded-xl p-6 space-y-5">
            <h2 className="font-semibold text-lg">Payment</h2>

            <label className="flex flex-col gap-1 text-sm">
              <span>Phone number</span>
              <input
                name="phone"
                placeholder="07XX XXX XXX"
                defaultValue={user.phone ?? ""}
                className="h-10 px-3 rounded-md border bg-background"
              />
              <span className="text-xs text-muted-foreground">
                Needed for M-Pesa. Card payments continue on Pesapal checkout.
              </span>
            </label>

            <div className="space-y-3 rounded-lg border bg-muted/30 p-4">
              <h3 className="text-sm font-semibold">Payment method</h3>
              <div className="grid gap-3">
                {paymentMethods.map((method, index) => (
                  <label
                    key={method.id}
                    className="flex cursor-pointer items-start gap-3 rounded-lg border bg-card px-4 py-3"
                  >
                    <input
                      type="radio"
                      name="paymentMethodCode"
                      value={method.code}
                      defaultChecked={index === 0}
                      className="mt-1"
                    />
                    <div>
                      <div className="font-medium">{paymentMethodLabel(method)}</div>
                      {method.instructions ? (
                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          {method.instructions}
                        </p>
                      ) : null}
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              Courses grant lifetime access upon payment confirmation.
            </p>
          </section>

          <aside className="bg-card border rounded-xl p-6 h-fit">
            <h2 className="font-semibold text-lg mb-4">Your course</h2>
            <div className="space-y-3">
              <div className="aspect-[16/9] bg-muted rounded-md overflow-hidden">
                <CourseCardImage
                  imageKey={course.thumbnailKey}
                  alt={course.title}
                  seed={course.slug}
                />
              </div>
              <div>
                <div className="font-medium">{course.title}</div>
              </div>
            </div>
            <dl className="mt-5 space-y-2 text-sm border-t pt-3">
              <div className="flex justify-between text-base">
                <dt className="font-semibold">Total</dt>
                <dd className="font-bold text-primary">{formatKES(course.priceKES)}</dd>
              </div>
            </dl>
            <button className="mt-5 h-11 w-full rounded-md bg-primary text-primary-foreground font-semibold hover:opacity-90">
              Continue to payment
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
}
