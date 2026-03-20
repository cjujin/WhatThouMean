import { NextResponse } from "next/server";

const corsHeaders = {
  "Access-Control-Allow-Origin":
    "chrome-extension://hgbijkjieaebecelpjfkilokadfedkpe",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Max-Age": "86400",
};

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const modernText = body.text
      .replace(/\bthou\b/gi, "you")
      .replace(/\bhath\b/gi, "has")
      .replace(/\bart\b/gi, "are");

    return NextResponse.json(
      { original: body.text, modern: modernText },
      { status: 200, headers: corsHeaders },
    );
  } catch (err) {
    return NextResponse.json(
      { error: "Fail" },
      { status: 500, headers: corsHeaders },
    );
  }
}
