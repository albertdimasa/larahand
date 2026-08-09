<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-indigo-600/30">10</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">Laravel Events &amp; Listeners</h2>
        <p class="text-sm text-slate-500">Pola Pub/Sub terdekopel untuk mengomunikasikan kejadian bisnis antar komponen aplikasi</p>
      </div>
    </div>

    <InfoBox tone="indigo">
      <template #label>⚡ Kapan Menggunakan Events &amp; Listeners?</template>
      Gunakan <strong>Events &amp; Listeners</strong> ketika satu aksi bisnis utama (misal: <code class="font-mono text-indigo-600">OrderShipped</code>) membutuhkan <strong>banyak tindakan balasan yang tidak saling berhubungan</strong> (kirim SMS ke pembeli, potong stok di gudang, beri poin ke seller). Events memungkinkan controller utama tetap bersih tanpa tahu siapa saja listener-nya.
    </InfoBox>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Contoh Syntax Event &amp; Queued Listener</h3>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CodeBlock filename="app/Events/OrderShipped.php" badge="Event Class" badge-class="text-indigo-600">&lt;?php

namespace App\Events;

use App\Models\Order;
use Illuminate\Foundation\Events\Dispatchable;

class OrderShipped
{
    use Dispatchable;

    public function __construct(
        public Order $order
    ) {}
}</CodeBlock>
        <CodeBlock filename="app/Listeners/SendShipmentNotification.php" badge="Listener Class" badge-class="text-indigo-600">&lt;?php

namespace App\Listeners;

use App\Events\OrderShipped;
use Illuminate\Contracts\Queue\ShouldQueue;

class SendShipmentNotification implements ShouldQueue
{
    <span class="text-slate-500">// Menangani event secara asynchronous via Queue</span>
    public function handle(OrderShipped $event): void
    {
        <span class="text-slate-500">// Kirim notifikasi via WhatsApp / Email</span>
    }
}</CodeBlock>
      </div>
    </div>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Pemicuan Event (Dispatching Event)</h3>
      <CodeBlock>&lt;?php

use App\Events\OrderShipped;

<span class="text-slate-500">// Memicu event secara bersih di Controller / Service</span>
OrderShipped::dispatch($order);</CodeBlock>
    </div>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">1. Satu Event Memicu Banyak Listener (Multiple Listeners)</h3>
      <p class="text-slate-600 text-sm mb-4">
        Di Laravel, Anda dapat menghubungkan **1 Event** ke **beberapa Listener sekaligus** di dalam provider (<code class="font-mono text-indigo-600">EventServiceProvider</code> / <code class="font-mono text-indigo-600">AppServiceProvider</code>). Saat event dipicu, semua listener yang terdaftar akan dieksekusi secara berurutan atau paralel via antrean queue.
      </p>
      <CodeBlock>&lt;?php

namespace App\Providers;

use App\Events\OrderShipped;
use App\Listeners\SendShipmentNotification;
use App\Listeners\DeductInventoryStock;
use App\Listeners\GrantLoyaltyPoints;
use Illuminate\Foundation\Support\Providers\EventServiceProvider as ServiceProvider;

class EventServiceProvider extends ServiceProvider
{
    <span class="text-slate-500">// 1 Event dihubungkan ke 3 Listener terpisah</span>
    protected $listen = [
        OrderShipped::class =&gt; [
            SendShipmentNotification::class, <span class="text-slate-500">// Listener 1: Kirim WA/Email (ShouldQueue)</span>
            DeductInventoryStock::class,     <span class="text-slate-500">// Listener 2: Potong Stok Gudang</span>
            GrantLoyaltyPoints::class,       <span class="text-slate-500">// Listener 3: Tambah Poin Member (ShouldQueue)</span>
        ],
    ];
}</CodeBlock>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs mt-6">
        <div class="p-4 bg-emerald-50/80 rounded-2xl border border-emerald-100">
          <strong class="text-emerald-900 font-bold block mb-2">✅ Kapan Harus Dipakai (When to Use):</strong>
          <ul class="text-slate-700 leading-relaxed space-y-1.5 list-disc pl-4">
            <li><strong>Efek Samping Independen:</strong> Ketika 1 event bisnis (misal: <code class="font-mono text-emerald-800">OrderShipped</code>) memicu beberapa reaksi terpisah yang tidak saling mempengaruhi (kirim notifikasi, potong stok, tambah poin).</li>
            <li><strong>Prinsip Open/Closed (SOLID):</strong> Memudahkan Anda menambah fitur baru di masa depan (misal: kirim data ke sistem analitik) cukup dengan menambah Listener baru tanpa menyentuh Controller/Event utama.</li>
            <li><strong>Kombinasi Sync &amp; Async:</strong> Sebagian reaksi dieksekusi secara langsung (*synchronous*), sementara reaksi berat lainnya dipindah ke antrean (*asynchronous queue*).</li>
          </ul>
        </div>
        <div class="p-4 bg-amber-50/80 rounded-2xl border border-amber-100">
          <strong class="text-amber-900 font-bold block mb-2">⚠️ Kapan Harus Dihindari (When NOT to Use):</strong>
          <ul class="text-slate-700 leading-relaxed space-y-1.5 list-disc pl-4">
            <li><strong>Langkah Sekuensial Saling Ketergantungan:</strong> Jika Listener B membutuhkan *return value* atau output dari Listener A. Gunakan **Services Layer** atau **Job Chain/Pipeline**!</li>
            <li><strong>Membutuhkan Atomic Database Rollback:</strong> Jika semua proses harus dibatalkan (*rollback*) sekaligus di dalam 1 <code class="font-mono text-amber-800">DB::transaction()</code> bila ada salah satu langkah yang gagal.</li>
            <li><strong>Aksi CRUD Tunggal:</strong> Jika suatu aksi tidak memiliki efek samping tambahan, cukup lakukan langsung di Controller/Action tanpa overhead Event-Listener.</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">2. Panduan Lengkap Event Subscriber</h3>
      <p class="text-slate-600 text-sm mb-4">
        <strong>Event Subscriber</strong> adalah kelas khusus yang dapat mendengarkan (*subscribe*) ke **banyak Event berbeda** sekaligus dari satu tempat terpusat, alih-alih membuat banyak file Listener terpisah untuk setiap event.
      </p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs mb-6">
        <div class="p-4 bg-slate-100/80 rounded-2xl border border-slate-200">
          <strong class="text-slate-900 font-bold block mb-1">📄 Listener Biasa:</strong>
          <p class="text-slate-600 leading-relaxed">1 File Class = 1 Event yang di-handle via method <code class="font-mono text-indigo-600">handle($event)</code>. Cocok untuk logika respon yang independen dan berdiri sendiri.</p>
        </div>
        <div class="p-4 bg-indigo-50/80 rounded-2xl border border-indigo-100">
          <strong class="text-indigo-900 font-bold block mb-1">📦 Event Subscriber:</strong>
          <p class="text-slate-700 leading-relaxed">1 File Class = Banyak Event yang di-handle via method-method khusus. Sangat cocok untuk mengelompokkan event dalam domain yang sama (misal: Auth, Order Lifecycle).</p>
        </div>
      </div>

      <div class="space-y-6">
        <CodeBlock filename="app/Listeners/UserEventSubscriber.php" badge="Subscriber Class" badge-class="text-indigo-600">&lt;?php

namespace App\Listeners;

use App\Events\UserRegistered;
use App\Events\UserLoggedIn;
use App\Events\UserLoggedOut;
use Illuminate\Events\Dispatcher;

class UserEventSubscriber
{
    <span class="text-slate-500">// 1. Method Handler untuk Event UserRegistered</span>
    public function handleUserRegistration(UserRegistered $event): void
    {
        <span class="text-slate-500">// Kirim email selamat datang</span>
    }

    <span class="text-slate-500">// 2. Method Handler untuk Event UserLoggedIn</span>
    public function handleUserLogin(UserLoggedIn $event): void
    {
        <span class="text-slate-500">// Update last_login_at &amp; ip_address</span>
    }

    <span class="text-slate-500">// 3. Method Handler untuk Event UserLoggedOut</span>
    public function handleUserLogout(UserLoggedOut $event): void
    {
        <span class="text-slate-500">// Catat log aktivitas logout</span>
    }

    <span class="text-slate-500">// Method utama registrasi subscriber yang menghubungkan Event -&gt; Handler Method</span>
    public function subscribe(Dispatcher $events): array
    {
        return [
            UserRegistered::class =&gt; 'handleUserRegistration',
            UserLoggedIn::class   =&gt; 'handleUserLogin',
            UserLoggedOut::class  =&gt; 'handleUserLogout',
        ];
    }
}</CodeBlock>

        <CodeBlock filename="Registrasi Event &amp; Subscriber (Laravel 10 vs Laravel 11)" badge="Version Differences" badge-class="text-indigo-600">&lt;?php

<span class="text-slate-500">// -------------------------------------------------------------</span>
<span class="text-slate-500">// 1. LARAVEL 11 (Auto-Discovery + AppServiceProvider)</span>
<span class="text-slate-500">// -------------------------------------------------------------</span>
<span class="text-slate-500">// Di Laravel 11, Event &amp; Listener biasa dipindai OTOMATIS tanpa registrasi manual!</span>
<span class="text-slate-500">// Jika ingin mendaftarkan Subscriber manual di Laravel 11, gunakan AppServiceProvider:</span>

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Event;
use App\Listeners\UserEventSubscriber;

class AppServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        <span class="text-slate-500">// Registrasi Subscriber di Laravel 11</span>
        Event::subscribe(UserEventSubscriber::class);
    }
}

<span class="text-slate-500">// -------------------------------------------------------------</span>
<span class="text-slate-500">// 2. LARAVEL 10 &amp; SEBELUMNYA (EventServiceProvider)</span>
<span class="text-slate-500">// -------------------------------------------------------------</span>
<span class="text-slate-500">// Di Laravel 10, EventServiceProvider sudah terdaftar otomatis oleh framework.</span>
<span class="text-slate-500">// Anda cukup menambahkan kelas Subscriber ke properti $subscribe:</span>

namespace App\Providers;

use App\Listeners\UserEventSubscriber;
use Illuminate\Foundation\Support\Providers\EventServiceProvider as ServiceProvider;

class EventServiceProvider extends ServiceProvider
{
    protected $subscribe = [
        UserEventSubscriber::class,
    ];
}</CodeBlock>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs mt-6">
          <div class="p-4 bg-emerald-50/80 rounded-2xl border border-emerald-100">
            <strong class="text-emerald-900 font-bold block mb-2">✅ Kapan Harus Dipakai (When to Use):</strong>
            <ul class="text-slate-700 leading-relaxed space-y-1.5 list-disc pl-4">
              <li><strong>Mengelompokkan Event Rumpun Sejenis:</strong> Saat Anda memiliki banyak event dalam 1 domain yang sama (misal: <code class="font-mono text-emerald-800">UserRegistered</code>, <code class="font-mono text-emerald-800">UserLoggedIn</code>, <code class="font-mono text-emerald-800">UserPasswordReset</code>).</li>
              <li><strong>Mencegah File Explosion:</strong> Mencegah penumpukan puluhan file Listener kecil di folder <code class="font-mono font-bold">app/Listeners/</code>.</li>
              <li><strong>Shared Helper Methods:</strong> Ketika beberapa event handler butuh menggunakan method helper atau state internal yang sama di dalam kelas subscriber tersebut.</li>
            </ul>
          </div>
          <div class="p-4 bg-amber-50/80 rounded-2xl border border-amber-100">
            <strong class="text-amber-900 font-bold block mb-2">⚠️ Kapan Harus Dihindari (When NOT to Use):</strong>
            <ul class="text-slate-700 leading-relaxed space-y-1.5 list-disc pl-4">
              <li><strong>Event Lintas Domain yang Tidak Berhubungan:</strong> Menggabungkan event yang tidak relevan (misal: Event <code class="font-mono text-amber-800">UserLoggedIn</code> dan <code class="font-mono text-amber-800">InvoiceGenerated</code>) ke dalam 1 Subscriber (memicu *God Class*).</li>
              <li><strong>Kebutuhan Queue Middleware Spesifik:</strong> Jika tiap listener membutuhkan pengaturan Queue Channel, Retries, atau Delay yang sangat berbeda-beda.</li>
              <li><strong>Aplikasi Sederhana / Event Sedikit:</strong> Jika aplikasi hanya memiliki 1-2 event sederhana, buat saja Listener Class biasa agar lebih simpel.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's Events &amp; Listeners</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan menumpuk semua instruksi efek samping (kirim email, webhook, kurangi stok) di dalam satu Controller; gunakan Events agar arsitektur terdekopel dan mudah ditambah di kemudian hari.</DoDontBox>
        <DoDontBox type="do">Tambahkan kontrak <code class="font-mono text-emerald-700">ShouldQueue</code> pada Listener yang memerlukan I/O jaringan lambat agar diproses di background worker.</DoDontBox>
      </div>
    </div>
  </section>
</template>