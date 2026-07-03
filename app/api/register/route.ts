import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, area } = body;

    if (!name || !phone || !area) {
      return NextResponse.json({ error: "Thiếu thông tin" }, { status: 400 });
    }

    console.log("New test-drive registration:", { name, phone, area, timestamp: new Date().toISOString() });

    return NextResponse.json({ success: true, message: "Đăng ký thành công" });
  } catch {
    return NextResponse.json({ error: "Lỗi server" }, { status: 500 });
  }
}
