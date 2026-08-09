<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-emerald-600 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-emerald-600/30">16</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">Laravel HTTP Middleware</h2>
        <p class="text-sm text-slate-500">Penyaringan HTTP Request, Otorisasi, Sebelum/Sesudah Controller, &amp; Pendaftaran Laravel 11 vs 10</p>
      </div>
    </div>

    <InfoBox tone="emerald">
      <template #label>⚡ Apa Fungsi Utama HTTP Middleware?</template>
      <strong>Middleware</strong> bertindak sebagai lapisan penyaring (*filter layer*) di antara HTTP Request dari pengguna dan Controller aplikasi Anda. Middleware digunakan untuk memeriksa otorisasi login/role, menerapkan *Rate Limiting*, mengamankan header CORS/CSRF, atau mencatat log akses sebelum request pernah menyentuh logika Controller utama.
    </InfoBox>

    <div class="space-y-8 mb-12">
      <div>
        <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-3">1. Membuat &amp; Anatomi Kelas Middleware</h3>
        <p class="text-slate-600 text-sm mb-3">
          Jalankan perintah Artisan berikut untuk membuat kelas Middleware baru di <code class="font-mono text-xs text-emerald-600">app/Http/Middleware/</code>:
        </p>
        <div class="p-3 bg-slate-900 rounded-xl text-xs font-mono text-emerald-400 mb-4 shadow-sm">
          php artisan make:middleware EnsureUserIsAdmin
        </div>
        <CodeBlock filename="app/Http/Middleware/EnsureUserIsAdmin.php" badge="Middleware Class" badge-class="text-emerald-600">&lt;?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserIsAdmin
{
    <span class="text-slate-500">// Method handle() dipanggil secara otomatis oleh Laravel saat HTTP Request lewat</span>
    public function handle(Request $request, Closure $next, string $role = 'admin'): Response
    {
        <span class="text-slate-500">// 1. BEFORE MIDDLEWARE: Logika diperiksa SEBELUM masuk ke Controller</span>
        if (!$request-&gt;user() || !$request-&gt;user()-&gt;hasRole($role)) {
            <span class="text-slate-500">// Hentikan request &amp; lempar respon 403 / Redirect</span>
            abort(403, 'Akses ditolak. Anda bukan Administrator!');
        }

        <span class="text-slate-500">// Teruskan request ke Controller berikutnya</span>
        $response = $next($request);

        <span class="text-slate-500">// 2. AFTER MIDDLEWARE: Manipulasi respon SETELAH dieksekusi Controller</span>
        $response-&gt;headers-&gt;set('X-Security-Policy', 'Strict-Mode');

        return $response;
    }

    <span class="text-slate-500">// 3. TERMINABLE MIDDLEWARE: Dipanggil SETELAH respon HTTP dikirim ke browser</span>
    public function terminate(Request $request, Response $response): void
    {
        <span class="text-slate-500">// Catat log audit / metrik ke database tanpa memperlambat pembacaan user</span>
    }
}</CodeBlock>
      </div>

      <div>
        <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-3">2. Panduan Pendaftaran Middleware (Laravel 11 vs Laravel 10)</h3>
        <p class="text-slate-600 text-sm mb-3">
          Di **Laravel 11 / 12 / 13**, file `Kernel.php` telah dihapus. Registrasi Middleware dilakukan terpusat di file <code class="font-mono text-xs text-emerald-600">bootstrap/app.php</code>:
        </p>
        <CodeBlock>&lt;?php

<span class="text-slate-500">// -------------------------------------------------------------</span>
<span class="text-slate-500">// 1. LARAVEL 11+ (bootstrap/app.php)</span>
<span class="text-slate-500">// -------------------------------------------------------------</span>
use App\Http\Middleware\EnsureUserIsAdmin;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    -&gt;withMiddleware(function (Middleware $middleware) {
        <span class="text-slate-500">// A. Registrasi Alias Middleware (untuk dipanggil di Routes)</span>
        $middleware-&gt;alias([
            'admin' =&gt; EnsureUserIsAdmin::class,
        ]);

        <span class="text-slate-500">// B. Registrasi Global Middleware (Berjalan di seluruh URL)</span>
        $middleware-&gt;append(EnsureUserIsAdmin::class);

        <span class="text-slate-500">// C. Registrasi Group Middleware ('web' / 'api')</span>
        $middleware-&gt;appendToGroup('web', EnsureUserIsAdmin::class);
    })-&gt;create();

<span class="text-slate-500">// -------------------------------------------------------------</span>
<span class="text-slate-500">// 2. LARAVEL 10 &amp; SEBELUMNYA (app/Http/Kernel.php)</span>
<span class="text-slate-500">// -------------------------------------------------------------</span>
<span class="text-slate-500">// Di Laravel 10, tambahkan ke properti $middlewareAliases di Kernel.php:</span>
protected $middlewareAliases = [
    'admin' =&gt; \App\Http\Middleware\EnsureUserIsAdmin::class,
];</CodeBlock>
      </div>

      <div>
        <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-3">3. Penggunaan Middleware di Routes &amp; Controller</h3>
        <p class="text-slate-600 text-sm mb-3">
          Setelah terdaftar, Anda dapat menerapkan middleware pada Route Group atau langsung di Controller:
        </p>
        <CodeBlock>&lt;?php

<span class="text-slate-500">// A. Penggunaan di File Routes (routes/web.php)</span>
use App\Http\Controllers\AdminDashboardController;

Route::middleware(['auth', 'admin:superadmin'])-&gt;group(function () {
    Route::get('/admin/dashboard', [AdminDashboardController::class, 'index']);
});

<span class="text-slate-500">// B. Penggunaan di Controller via Class Attribute (Laravel 11+)</span>
namespace App\Http\Controllers;

use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class AdminDashboardController extends Controller implements HasMiddleware
{
    public static function middleware(): array
    {
        return [
            'auth',
            new Middleware('admin', only: ['index', 'store']),
        ];
    }
}</CodeBlock>
      </div>

      <div>
        <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-3">4. Syntax &amp; Penggunaan Middleware di Dunia Nyata (Real-World Use Cases)</h3>
        <p class="text-slate-600 text-sm mb-4">
          Berikut adalah 6 contoh syntax lengkap penulisan HTTP Middleware untuk berbagai kebutuhan proyek profesional:
        </p>

        <div class="space-y-6">
          <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <h4 class="font-bold text-emerald-700 text-xs uppercase tracking-wider mb-2">1. 🔐 Otorisasi Role Pengguna (Role-Based Access Control / RBAC)</h4>
            <p class="text-slate-600 text-xs mb-3">Memeriksa apakah pengguna yang sedang login memiliki role yang diizinkan sebelum mengakses halaman sensitif.</p>
            <CodeBlock>&lt;?php

public function handle(Request $request, Closure $next, ...$roles): Response
{
    if (!$request-&gt;user() || !in_array($request-&gt;user()-&gt;role, $roles)) {
        abort(403, 'Akses Ditolak: Anda tidak memiliki wewenang untuk halaman ini!');
    }

    return $next($request);
}</CodeBlock>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <h4 class="font-bold text-emerald-700 text-xs uppercase tracking-wider mb-2">2. 🛡️ Rate Limiting &amp; Anti-Spam (Throttle Limit)</h4>
            <p class="text-slate-600 text-xs mb-3">Membatasi jumlah percobaan submit form (misal: max 5x per menit) untuk mencegah Brute-Force &amp; DoS.</p>
            <CodeBlock>&lt;?php

<span class="text-slate-500">// 1. Definisi di AppServiceProvider atau bootstrap/app.php:</span>
RateLimiter::for('login-attempts', function (Request $request) {
    return Limit::perMinute(5)-&gt;by($request-&gt;ip()); <span class="text-slate-500">// Max 5 request/menit per IP</span>
});

<span class="text-slate-500">// 2. Dipasang pada Route:</span>
Route::post('/login', [AuthController::class, 'login'])-&gt;middleware('throttle:login-attempts');</CodeBlock>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <h4 class="font-bold text-emerald-700 text-xs uppercase tracking-wider mb-2">3. 🌐 Security Headers Injection (After Middleware)</h4>
            <p class="text-slate-600 text-xs mb-3">Menambahkan header keamanan HTTP pada respon server untuk mencegah Clickjacking &amp; XSS attack.</p>
            <CodeBlock>&lt;?php

public function handle(Request $request, Closure $next): Response
{
    $response = $next($request);

    <span class="text-slate-500">// Tambahkan header keamanan HTTP pada respon</span>
    $response-&gt;headers-&gt;set('X-Frame-Options', 'DENY');
    $response-&gt;headers-&gt;set('X-XSS-Protection', '1; mode=block');
    $response-&gt;headers-&gt;set('X-Content-Type-Options', 'nosniff');

    return $response;
}</CodeBlock>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <h4 class="font-bold text-emerald-700 text-xs uppercase tracking-wider mb-2">4. 🧹 Sanitasi &amp; Normalisasi Input Teks</h4>
            <p class="text-slate-600 text-xs mb-3">Membersihkan karakter khusus atau menormalisasi format input (misal: nomor HP ke format standar 62) sebelum masuk ke Controller.</p>
            <CodeBlock>&lt;?php

public function handle(Request $request, Closure $next): Response
{
    if ($request-&gt;has('phone')) {
        <span class="text-slate-500">// Bersihkan karakter non-digit</span>
        $cleanPhone = preg_replace('/[^0-9]/', '', $request-&gt;input('phone'));
        $request-&gt;merge(['phone' =&gt; $cleanPhone]);
    }

    return $next($request);
}</CodeBlock>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <h4 class="font-bold text-emerald-700 text-xs uppercase tracking-wider mb-2">5. 📊 Audit Logging Pasca-Respon (Terminable Middleware)</h4>
            <p class="text-slate-600 text-xs mb-3">Mencatat aktivitas user ke database log **SETELAH** respon dikirim ke browser, sehingga proses logging hampir 0ms dan tidak memperlambat respon user.</p>
            <CodeBlock>&lt;?php

public function handle(Request $request, Closure $next): Response
{
    return $next($request);
}

public function terminate(Request $request, Response $response): void
{
    <span class="text-slate-500">// Berjalan otomatis SETELAH respon dikirim ke client</span>
    AuditLog::create([
        'user_id' =&gt; $request-&gt;user()?-&gt;id,
        'url' =&gt; $request-&gt;fullUrl(),
        'method' =&gt; $request-&gt;method(),
        'status' =&gt; $response-&gt;getStatusCode(),
        'ip_address' =&gt; $request-&gt;ip(),
    ]);
}</CodeBlock>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <h4 class="font-bold text-emerald-700 text-xs uppercase tracking-wider mb-2">6. 🌍 Lokalisasi Bahasa Otomatis (Set Locale)</h4>
            <p class="text-slate-600 text-xs mb-3">Mengubah bahasa terjemahan aplikasi Laravel (`App::setLocale()`) secara otomatis mengikuti header HTTP client.</p>
            <CodeBlock>&lt;?php

public function handle(Request $request, Closure $next): Response
{
    $lang = $request-&gt;header('Accept-Language', 'id');

    if (in_array($lang, ['id', 'en', 'es'])) {
        app()-&gt;setLocale($lang);
    }

    return $next($request);
}</CodeBlock>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's HTTP Middleware</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan memasukkan logika bisnis inti aplikasi (misal: proses pembayaran, insert data pesanan) di dalam Middleware; gunakan Middleware murni hanya untuk *filtering* dan otorisasi.</DoDontBox>
        <DoDontBox type="do">Gunakan **Middleware Parameters** (<code class="font-mono text-emerald-700">'admin:editor'</code>) agar satu kelas Middleware yang sama dapat digunakan secara fleksibel untuk memeriksa berbagai role pengguna yang berbeda.</DoDontBox>
      </div>
    </div>
  </section>
</template>