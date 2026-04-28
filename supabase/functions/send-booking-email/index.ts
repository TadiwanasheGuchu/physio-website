import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface BookingPayload {
  patient_name: string;
  patient_email: string;
  patient_phone: string;
  service_name: string;
  starts_at: string;
  notes?: string;
}

const resendKey = Deno.env.get("RESEND_API_KEY");
const clinicEmail = Deno.env.get("CLINIC_EMAIL") ?? "hello@kuisebmundphysio.na";
const fromEmail = Deno.env.get("FROM_EMAIL") ?? "Kuisebmund Physio <onboarding@resend.dev>";

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const body = (await req.json()) as BookingPayload;

    if (!resendKey) {
      console.log("RESEND_API_KEY not set — skipping email send. Booking:", body);
      return new Response(JSON.stringify({ skipped: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const resend = new Resend(resendKey);
    const when = new Date(body.starts_at).toLocaleString("en-GB", {
      dateStyle: "full",
      timeStyle: "short",
      timeZone: "Africa/Windhoek",
    });

    // Notify clinic
    await resend.emails.send({
      from: fromEmail,
      to: [clinicEmail],
      subject: `New booking — ${body.patient_name}`,
      html: `
        <h2 style="font-family:Georgia,serif;">New booking request</h2>
        <p><strong>${body.patient_name}</strong> has requested a session.</p>
        <ul>
          <li><strong>Service:</strong> ${body.service_name}</li>
          <li><strong>When:</strong> ${when}</li>
          <li><strong>Phone:</strong> ${body.patient_phone}</li>
          <li><strong>Email:</strong> ${body.patient_email}</li>
        </ul>
        ${body.notes ? `<p><strong>Notes:</strong><br/>${body.notes}</p>` : ""}
      `,
    });

    // Confirm to patient
    await resend.emails.send({
      from: fromEmail,
      to: [body.patient_email],
      subject: "We've received your booking — Kuisebmund Physio",
      html: `
        <div style="font-family:Georgia,serif;max-width:520px;">
          <h2>Thanks, ${body.patient_name.split(" ")[0]}.</h2>
          <p>We've received your request for a <strong>${body.service_name}</strong> session on <strong>${when}</strong>.</p>
          <p>We'll confirm shortly — usually within a working day. If anything changes in the meantime, just reply to this email or give us a call.</p>
          <p style="margin-top:2rem;">Warmly,<br/>Kuisebmund Physio<br/>Swakopmund</p>
        </div>
      `,
    });

    return new Response(JSON.stringify({ ok: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("send-booking-email error:", e);
    return new Response(JSON.stringify({ error: (e as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
