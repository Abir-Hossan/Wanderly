import { ActionForm } from "@/components/shared/action-form";
import { DetailBlock } from "@/components/shared/page-frame";
import { todayUtc } from "@/features/booking/quote";
import { simulatePayment } from "@/features/payments/actions";
import { sandboxPaymentsEnabled } from "@/features/payments/provider.server";
import { readSandboxPayment } from "@/features/payments/service.server";

export async function SandboxPayment({ userId, bookingId, status, departure }: Readonly<{ userId: string; bookingId: string; status: string; departure: string }>) {
  if (!sandboxPaymentsEnabled()) return null;
  const record = await readSandboxPayment(userId, bookingId);
  return <div className="mt-6">
    <DetailBlock title="Sandbox payment">
      <p>Demonstration only. This simulation collects no payment details and does not confirm the booking.</p>
      {record?.status === "sandbox_succeeded" ? <p className="mt-3 font-semibold text-primary">Sandbox simulation recorded.</p> :
        (["requested", "confirmed"].includes(status) && departure >= todayUtc()) ?
          <ActionForm action={simulatePayment.bind(null, bookingId)} submit="Simulate test payment" className="mt-4 grid gap-3">
            <label className="flex items-center gap-2"><input type="checkbox" name="confirmSandbox" required />I understand this is a sandbox payment.</label>
          </ActionForm> : <p className="mt-3">This booking is unavailable for simulation.</p>}
    </DetailBlock>
  </div>;
}
