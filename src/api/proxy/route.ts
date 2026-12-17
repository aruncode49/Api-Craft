import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { url, method, headers, body } = await req.json();

  try {
    const response = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    const data = await response.text();

    return NextResponse.json({
      status: response.status,
      data,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Request failed" },
      { status: 500 }
    );
  }
}