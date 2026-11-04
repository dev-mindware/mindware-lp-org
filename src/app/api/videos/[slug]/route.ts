import { NextRequest, NextResponse } from "next/server";

const VIDEO_DRIVE_IDS: Record<string, string> = {
  eraldina: "1jJdCt2OoE_7rRaiSVPcxOQYiI-FKVDFb",
  nilse: "1Yu0SxoZ1LfX6wrkpYpq9nR71ExheBJrg",
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const driveId = VIDEO_DRIVE_IDS[slug.toLowerCase()] || slug;

  if (!driveId || driveId.length < 10) {
    return new NextResponse("Vídeo não encontrado", { status: 404 });
  }

  const driveUrl = `https://drive.usercontent.google.com/download?id=${driveId}&export=download`;

  const range = request.headers.get("range");
  const headers: Record<string, string> = {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  };

  if (range) {
    headers["Range"] = range;
  }

  try {
    const upstream = await fetch(driveUrl, {
      headers,
      signal: request.signal,
    });

    if (!upstream.ok && upstream.status !== 206) {
      return new NextResponse("Erro ao obter vídeo do servidor de origem", {
        status: upstream.status,
      });
    }

    const responseHeaders = new Headers();
    responseHeaders.set(
      "Content-Type",
      upstream.headers.get("content-type") || "video/mp4"
    );
    responseHeaders.set("Content-Disposition", "inline");
    responseHeaders.set("Accept-Ranges", "bytes");
    responseHeaders.set("Cache-Control", "public, max-age=3600");

    const contentLength = upstream.headers.get("content-length");
    if (contentLength) responseHeaders.set("Content-Length", contentLength);

    const contentRange = upstream.headers.get("content-range");
    if (contentRange) responseHeaders.set("Content-Range", contentRange);

    return new NextResponse(upstream.body, {
      status: upstream.status,
      headers: responseHeaders,
    });
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "AbortError") {
      return new NextResponse(null, { status: 499 });
    }
    console.error("Erro ao transmitir vídeo do Google Drive:", error);
    return new NextResponse("Erro ao carregar o vídeo", { status: 500 });
  }
}

