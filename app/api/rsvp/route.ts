import { NextRequest, NextResponse } from 'next/server';
import weddingConfig from '@/src/weddingConfig';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, side, attendance, guestCount, message, sticker } = body;

    if (!name || typeof name !== 'string' || !name.trim()) {
      return NextResponse.json(
        { success: false, error: 'Tên khách mời không được để trống' },
        { status: 400 }
      );
    }

    const scriptUrl =
      process.env.GOOGLE_SHEET_SCRIPT_URL ||
      weddingConfig.rsvpConfig?.googleSheetScriptUrl;

    const createdAt = new Date().toLocaleString('vi-VN', {
      timeZone: 'Asia/Ho_Chi_Minh',
      hour12: false,
    });

    const sideText =
      side === 'groom' ? 'Nhà Trai' : side === 'bride' ? 'Nhà Gái' : 'Cả Hai Bên';
    const attendanceText =
      attendance === 'attending' ? 'Chắc chắn sẽ tới' : 'Không tham dự (lời chúc từ xa)';

    // Safely parse guestCount (supports 0, 1, 2, '3+')
    const parsedCount =
      attendance === 'attending'
        ? (guestCount === '3+' || guestCount === 3)
          ? '3+'
          : (Number.isFinite(Number(guestCount)) ? Number(guestCount) : 0)
        : 0;

    const payload = {
      name: name.trim(),
      side: sideText,
      attendance: attendanceText,
      guestCount: parsedCount,
      message: message?.trim() || 'Chúc hai bạn trăm năm hạnh phúc, vẹn tròn viên mãn!',
      sticker: typeof sticker === 'string' && sticker.trim() ? sticker.trim() : 'heart-hands',
      createdAt,
    };

    if (scriptUrl && scriptUrl.trim()) {
      try {
        const response = await fetch(scriptUrl.trim(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
          body: JSON.stringify(payload),
          redirect: 'follow',
          signal: AbortSignal.timeout(6000),
        });
        const result = await response.text();
        return NextResponse.json({
          success: true,
          mode: 'google_sheet',
          entry: payload,
          result,
        });
      } catch (err: any) {
        console.error('[RSVP API] Lỗi gửi sang Google Sheet:', err);
        return NextResponse.json(
          {
            success: true,
            mode: 'fallback_local',
            entry: payload,
            warning: 'Không thể kết nối đến Google Sheet, đã lưu tạm trên thiết bị',
          },
          { status: 200 }
        );
      }
    }

    // Default mode: no script URL configured yet
    return NextResponse.json({
      success: true,
      mode: 'local',
      entry: payload,
    });
  } catch (err: any) {
    console.error('[RSVP API Error]:', err);
    return NextResponse.json(
      { success: false, error: err.message || 'Lỗi xử lý server' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const scriptUrl =
      process.env.GOOGLE_SHEET_SCRIPT_URL ||
      weddingConfig.rsvpConfig?.googleSheetScriptUrl;

    if (scriptUrl && scriptUrl.trim()) {
      try {
        const response = await fetch(`${scriptUrl.trim()}?action=getWishes`, {
          method: 'GET',
          redirect: 'follow',
          next: { revalidate: 30 },
          signal: AbortSignal.timeout(5000),
        });
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          return NextResponse.json(
            { success: true, source: 'google_sheet', wishes: data },
            {
              headers: {
                'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=120',
              },
            }
          );
        }
      } catch (err) {
        console.error('[RSVP API] Lỗi tải lời chúc từ Google Sheet:', err);
      }
    }

    return NextResponse.json({
      success: true,
      source: 'config_fallback',
      wishes: weddingConfig.initialGuestbook,
    });
  } catch {
    return NextResponse.json({
      success: true,
      source: 'config_fallback',
      wishes: weddingConfig.initialGuestbook,
    });
  }
}
