import { NextResponse } from "next/server";

// 1. Define the "Source of Truth" for security headers
const corsHeaders = {
  "Access-Control-Allow-Origin": "chrome-extension://hgbijkjieaebecelpjfkilokadfedkpe",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Max-Age": "86400",
};

// 2. The Preflight (Security Handshake)
export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders, // Clean reference
  });
}

// 3. The Actual Logic
export async function POST(req: Request) {
  try {
    const body = await req.json();

    // LOG: Request Arrival
    console.log(`\n[NEXT.JS: API Route] 📨 POST Request Received: "${body.text}"`);

    const modernText = body.text
      .replace(/\bthou\b/gi, "you")
      .replace(/\bhath\b/gi, "has")
      .replace(/\bart\b/gi, "are");

    // LOG: Success and Exit
    console.log(`[NEXT.JS: API Route] 🚀 Sending Response: "${modernText}"\n`);

    return NextResponse.json(
      { original: body.text, modern: modernText },
      { status: 200, headers: corsHeaders } // Clean reference
    );
  } catch (err) {
    console.error(`[NEXT.JS: Error] 💥 Internal Failure:`, err);
    return NextResponse.json(
      { error: "Fail" },
      { status: 500, headers: corsHeaders } // Clean reference
    );
  }
}