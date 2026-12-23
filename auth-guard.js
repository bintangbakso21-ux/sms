export default async (request, context) => {
  const url = new URL(request.url);

  // Izinkan akses ke halaman login dan aset internal Netlify Identity
  if (url.pathname === "/login.html" || url.pathname.startsWith("/.netlify/")) {
    return context.next();
  }

  // Cek apakah pengunjung sudah punya cookie login dari Netlify Identity
  const cookieHeader = request.headers.get("cookie") || "";
  const hasLoginToken = cookieHeader.includes("nf_jwt=");

  if (!hasLoginToken) {
    // Jika belum login, paksa pindah ke halaman login.html
    return Response.redirect(new URL("/login.html", request.url), 302);
  }

  // Jika sudah login, tampilkan halaman website
  return context.next();
};

export const config = {
  path: "/*",
};
