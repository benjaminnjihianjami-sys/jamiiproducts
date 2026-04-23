import { listPaymentMethodConfigsForAdmin, PAYMENT_METHOD_CODES } from "@/lib/payment-config";
import { saveMpesaConfig, savePesapalConfig } from "./actions";

export default async function AdminPaymentOptionsPage() {
  const methods = await listPaymentMethodConfigsForAdmin();
  const mpesa = methods.find((method) => method.code === PAYMENT_METHOD_CODES.MPESA);
  const pesapal = methods.find((method) => method.code === PAYMENT_METHOD_CODES.PESAPAL);

  return (
    <div className="mx-auto max-w-6xl p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Payment Options</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Configure live gateway credentials, checkout presentation, and which payment methods customers can use.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        {mpesa ? (
          <section className="rounded-xl border bg-card p-6">
            <div className="mb-5">
              <h2 className="text-xl font-semibold">M-Pesa STK Push</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Used for direct Safaricom prompts with order totals generated from the catalog.
              </p>
            </div>
            <form action={saveMpesaConfig} className="grid gap-4">
              <label className="text-sm">
                <span className="mb-1 block">Display name</span>
                <input
                  name="displayName"
                  defaultValue={mpesa.displayName}
                  className="h-10 w-full rounded-md border bg-background px-3"
                />
              </label>
              <label className="text-sm">
                <span className="mb-1 block">Instructions</span>
                <textarea
                  name="instructions"
                  rows={3}
                  defaultValue={mpesa.instructions ?? ""}
                  className="w-full rounded-md border bg-background px-3 py-2"
                />
              </label>
              <div className="grid gap-4 md:grid-cols-3">
                <label className="text-sm">
                  <span className="mb-1 block">Mode</span>
                  <select
                    name="mode"
                    defaultValue={mpesa.mode}
                    className="h-10 w-full rounded-md border bg-background px-3"
                  >
                    <option value="SANDBOX">Sandbox</option>
                    <option value="LIVE">Live</option>
                  </select>
                </label>
                <label className="text-sm">
                  <span className="mb-1 block">Sort order</span>
                  <input
                    name="sortOrder"
                    type="number"
                    defaultValue={mpesa.sortOrder}
                    className="h-10 w-full rounded-md border bg-background px-3"
                  />
                </label>
                <label className="flex items-end gap-2 text-sm">
                  <input type="checkbox" name="isEnabled" defaultChecked={mpesa.isEnabled} />
                  <span>Enabled in checkout</span>
                </label>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-sm">
                  <span className="mb-1 block">Consumer key</span>
                  <input
                    name="consumerKey"
                    defaultValue={mpesa.decryptedConfig && "consumerKey" in mpesa.decryptedConfig ? mpesa.decryptedConfig.consumerKey : ""}
                    className="h-10 w-full rounded-md border bg-background px-3"
                  />
                </label>
                <label className="text-sm">
                  <span className="mb-1 block">Consumer secret</span>
                  <input
                    name="consumerSecret"
                    defaultValue={mpesa.decryptedConfig && "consumerSecret" in mpesa.decryptedConfig ? mpesa.decryptedConfig.consumerSecret : ""}
                    className="h-10 w-full rounded-md border bg-background px-3"
                  />
                </label>
                <label className="text-sm">
                  <span className="mb-1 block">Shortcode</span>
                  <input
                    name="shortcode"
                    defaultValue={mpesa.decryptedConfig && "shortcode" in mpesa.decryptedConfig ? mpesa.decryptedConfig.shortcode : ""}
                    className="h-10 w-full rounded-md border bg-background px-3"
                  />
                </label>
                <label className="text-sm">
                  <span className="mb-1 block">Passkey</span>
                  <input
                    name="passkey"
                    defaultValue={mpesa.decryptedConfig && "passkey" in mpesa.decryptedConfig ? mpesa.decryptedConfig.passkey : ""}
                    className="h-10 w-full rounded-md border bg-background px-3"
                  />
                </label>
              </div>
              <label className="text-sm">
                <span className="mb-1 block">Callback base URL</span>
                <input
                  name="callbackBaseUrl"
                  defaultValue={mpesa.decryptedConfig && "callbackBaseUrl" in mpesa.decryptedConfig ? mpesa.decryptedConfig.callbackBaseUrl ?? "" : ""}
                  placeholder="https://www.jamiiproducts.co.ke"
                  className="h-10 w-full rounded-md border bg-background px-3"
                />
              </label>
              <button className="h-10 rounded-md bg-primary px-4 font-medium text-primary-foreground hover:opacity-90">
                Save M-Pesa settings
              </button>
            </form>
          </section>
        ) : null}

        {pesapal ? (
          <section className="rounded-xl border bg-card p-6">
            <div className="mb-5">
              <h2 className="text-xl font-semibold">Pesapal Cards</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Hosted checkout for cards and future aggregator-supported payment methods.
              </p>
            </div>
            <form action={savePesapalConfig} className="grid gap-4">
              <label className="text-sm">
                <span className="mb-1 block">Display name</span>
                <input
                  name="displayName"
                  defaultValue={pesapal.displayName}
                  className="h-10 w-full rounded-md border bg-background px-3"
                />
              </label>
              <label className="text-sm">
                <span className="mb-1 block">Instructions</span>
                <textarea
                  name="instructions"
                  rows={3}
                  defaultValue={pesapal.instructions ?? ""}
                  className="w-full rounded-md border bg-background px-3 py-2"
                />
              </label>
              <div className="grid gap-4 md:grid-cols-3">
                <label className="text-sm">
                  <span className="mb-1 block">Mode</span>
                  <select
                    name="mode"
                    defaultValue={pesapal.mode}
                    className="h-10 w-full rounded-md border bg-background px-3"
                  >
                    <option value="SANDBOX">Sandbox</option>
                    <option value="LIVE">Live</option>
                  </select>
                </label>
                <label className="text-sm">
                  <span className="mb-1 block">Sort order</span>
                  <input
                    name="sortOrder"
                    type="number"
                    defaultValue={pesapal.sortOrder}
                    className="h-10 w-full rounded-md border bg-background px-3"
                  />
                </label>
                <label className="flex items-end gap-2 text-sm">
                  <input type="checkbox" name="isEnabled" defaultChecked={pesapal.isEnabled} />
                  <span>Enabled in checkout</span>
                </label>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-sm">
                  <span className="mb-1 block">Consumer key</span>
                  <input
                    name="consumerKey"
                    defaultValue={pesapal.decryptedConfig && "consumerKey" in pesapal.decryptedConfig ? pesapal.decryptedConfig.consumerKey : ""}
                    className="h-10 w-full rounded-md border bg-background px-3"
                  />
                </label>
                <label className="text-sm">
                  <span className="mb-1 block">Consumer secret</span>
                  <input
                    name="consumerSecret"
                    defaultValue={pesapal.decryptedConfig && "consumerSecret" in pesapal.decryptedConfig ? pesapal.decryptedConfig.consumerSecret : ""}
                    className="h-10 w-full rounded-md border bg-background px-3"
                  />
                </label>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-sm">
                  <span className="mb-1 block">Callback base URL</span>
                  <input
                    name="callbackBaseUrl"
                    defaultValue={pesapal.decryptedConfig && "callbackBaseUrl" in pesapal.decryptedConfig ? pesapal.decryptedConfig.callbackBaseUrl ?? "" : ""}
                    placeholder="https://www.jamiiproducts.co.ke"
                    className="h-10 w-full rounded-md border bg-background px-3"
                  />
                </label>
                <label className="text-sm">
                  <span className="mb-1 block">Registered IPN ID (optional)</span>
                  <input
                    name="ipnId"
                    defaultValue={pesapal.decryptedConfig && "ipnId" in pesapal.decryptedConfig ? pesapal.decryptedConfig.ipnId ?? "" : ""}
                    className="h-10 w-full rounded-md border bg-background px-3"
                  />
                </label>
              </div>
              <button className="h-10 rounded-md bg-primary px-4 font-medium text-primary-foreground hover:opacity-90">
                Save Pesapal settings
              </button>
            </form>
          </section>
        ) : null}
      </div>
    </div>
  );
}
