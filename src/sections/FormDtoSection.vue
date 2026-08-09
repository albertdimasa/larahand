<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-blue-600/30">12</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">Form Request &amp; Data Transfer Object (DTO)</h2>
        <p class="text-sm text-slate-500">Validasi input HTTP terpisah &amp; enkapsulasi data aman dengan DTO strongly-typed</p>
      </div>
    </div>

    <InfoBox tone="blue">
      <template #label>⚡ Mengapa Kombinasi Form Request &amp; DTO Sangat Penting?</template>
      <strong>Form Request</strong> bertugas memvalidasi input HTTP dan memastikan hanya data valid yang masuk ke aplikasi. <strong>DTO (Data Transfer Object)</strong> kemudian membungkus data tervalidasi tersebut ke dalam objek PHP bertipe eksplisit (*strongly-typed*) dengan properti <code class="font-mono text-blue-600">readonly</code>. Kombinasi ini membuang kebiasaan buruk melempar array mentah <code class="font-mono text-blue-600">$request-&gt;all()</code> ke Service/Action.
    </InfoBox>

    <div class="space-y-8 mb-12">
      <div>
        <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-3">1. Membuat &amp; Mengonfigurasi Form Request</h3>
        <p class="text-slate-600 text-sm mb-3">
          Gunakan perintah Artisan berikut untuk membuat kelas Form Request baru di folder <code class="font-mono text-xs text-blue-600">app/Http/Requests/</code>:
        </p>
        <div class="p-3 bg-slate-900 rounded-xl text-xs font-mono text-emerald-400 mb-4 shadow-sm">
          php artisan make:request StoreUserRequest
        </div>
        <CodeBlock filename="app/Http/Requests/StoreUserRequest.php" badge="Form Request Class" badge-class="text-blue-600">&lt;?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;

class StoreUserRequest extends FormRequest
{
    <span class="text-slate-500">// 1. Otorisasi Hak Akses (Return true jika diizinkan)</span>
    public function authorize(): bool
    {
        return true; <span class="text-slate-500">// Atau check: $this-&gt;user()?-&gt;can('create-user');</span>
    }

    <span class="text-slate-500">// 2. Pre-processing / Sanitasi Input sebelum diproses Aturan Validasi</span>
    protected function prepareForValidation(): void
    {
        $this-&gt;merge([
            'email' =&gt; Str::lower(trim($this-&gt;email)), <span class="text-slate-500">// Otomatis lowercase &amp; trim email</span>
        ]);
    }

    <span class="text-slate-500">// 3. Aturan Validasi Input</span>
    public function rules(): array
    {
        return [
            'name'     =&gt; ['required', 'string', 'max:255'],
            'email'    =&gt; ['required', 'email', 'unique:users,email'],
            'password' =&gt; ['required', 'string', 'min:8'],
            'role'     =&gt; ['required', 'in:admin,member'],
        ];
    }

    <span class="text-slate-500">// 4. Custom Pesan Error Bahasa Indonesia (Opsional)</span>
    public function messages(): array
    {
        return [
            'name.required'  =&gt; 'Nama lengkap wajib diisi.',
            'email.required' =&gt; 'Alamat email wajib diisi.',
            'email.unique'   =&gt; 'Alamat email ini sudah terdaftar.',
            'password.min'   =&gt; 'Password minimal harus 8 karakter.',
        ];
    }
}</CodeBlock>
      </div>

      <div>
        <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-3">2. Data Transfer Object Class (<code class="font-mono text-xs text-blue-600">app/DataTransferObjects/UserData.php</code>)</h3>
        <CodeBlock>&lt;?php

namespace App\DataTransferObjects;

use App\Http\Requests\StoreUserRequest;

readonly class UserData
{
    public function __construct(
        public string $name,
        public string $email,
        public string $password,
        public string $role,
    ) {}

    <span class="text-slate-500">// Static factory method dari Form Request</span>
    public static function fromRequest(StoreUserRequest $request): self
    {
        $validated = $request-&gt;validated();

        return new self(
            name: $validated['name'],
            email: $validated['email'],
            password: $validated['password'],
            role: $validated['role'],
        );
    }
}</CodeBlock>
      </div>

      <div>
        <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-3">3. Penggunaan Bersih di Controller</h3>
        <CodeBlock>&lt;?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreUserRequest;
use App\DataTransferObjects\UserData;
use App\Actions\CreateUserAction;

class UserController extends Controller
{
    public function store(StoreUserRequest $request, CreateUserAction $action)
    {
        <span class="text-slate-500">// Konversi input ter-validasi menjadi DTO bertipe data pasti</span>
        $dto = UserData::fromRequest($request);

        <span class="text-slate-500">// Kirim DTO aman ke Action / Service Layer</span>
        $user = $action-&gt;execute($dto);

        return response()-&gt;json(['message' =&gt; 'User berhasil dibuat', 'data' =&gt; $user], 201);
    }
}</CodeBlock>
        <div class="mt-3 p-4 bg-blue-50/80 rounded-xl border border-blue-100 text-xs text-blue-950">
          <strong>🔄 Alur Eksekusi Otomatis Laravel:</strong>
          <ol class="list-decimal pl-4 mt-1.5 space-y-1 text-slate-700">
            <li>Saat HTTP Request masuk ke method <code class="font-mono text-blue-700">store(StoreUserRequest $request)</code>, Laravel <strong>otomatis</strong> mengeksekusi <code class="font-mono text-blue-700">authorize()</code>. Jika <code class="font-mono text-red-600">false</code>, HTTP 403 Forbidden langsung di-return.</li>
            <li>Menjalankan <code class="font-mono text-blue-700">prepareForValidation()</code> untuk membersihkan/sanitasi input sebelum diperiksa.</li>
            <li>Memeriksa input terhadap aturan di <code class="font-mono text-blue-700">rules()</code>. Jika ada yang melanggar, Laravel <strong>otomatis menghentikan eksekusi</strong> dan mereturn respon HTTP 422 JSON (API) atau Redirect back dengan errors (Web). Kode di dalam method Controller <strong>hanya akan dieksekusi jika validasi 100% lulus!</strong></li>
          </ol>
        </div>
      </div>
    </div>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Perbandingan: Form Request Tanpa DTO vs Dengan DTO</h3>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
        <div class="bg-white p-5 rounded-2xl border border-red-200 shadow-sm">
          <div class="flex items-center justify-between mb-3 border-b border-red-100 pb-2">
            <span class="font-bold text-red-700">❌ TANPA DTO (Menggunakan Array Mentah)</span>
            <span class="px-2 py-0.5 bg-red-100 text-red-700 rounded text-[11px] font-semibold">Unsafe Array</span>
          </div>
          <CodeBlock>&lt;?php

<span class="text-slate-500">// Controller</span>
$validated = $request-&gt;validated();
$service-&gt;create($validated);

<span class="text-slate-500">// Service Layer</span>
public function create(array $data) {
    User::create([
        'name'  =&gt; $data['name'], <span class="text-red-400">// Rawan typo key!</span>
        'email' =&gt; $data['email'],
    ]);
}</CodeBlock>
          <ul class="space-y-1.5 text-slate-600 list-disc pl-4 mt-3">
            <li><strong>Tidak ada Auto-complete IDE:</strong> Editor tidak tahu key apa saja yang ada di dalam array <code class="font-mono">$data</code>.</li>
            <li><strong>Risiko Error Typo Key:</strong> Jika salah ketik <code class="font-mono text-red-600">$data['e-mail']</code>, error baru ketahuan saat aplikasi di-running.</li>
            <li><strong>Tipe Data Rawan Berubah (Mutable):</strong> Nilai di dalam array bisa diubah di tengah jalan.</li>
          </ul>
        </div>

        <div class="bg-white p-5 rounded-2xl border border-emerald-200 shadow-sm">
          <div class="flex items-center justify-between mb-3 border-b border-emerald-100 pb-2">
            <span class="font-bold text-emerald-700">✅ DENGAN DTO (Strongly-Typed Object)</span>
            <span class="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded text-[11px] font-semibold">Type Safe &amp; Clean</span>
          </div>
          <CodeBlock>&lt;?php

<span class="text-slate-500">// Controller</span>
$dto = UserData::fromRequest($request);
$service-&gt;create($dto);

<span class="text-slate-500">// Service Layer</span>
public function create(UserData $data) {
    User::create([
        'name'  =&gt; $data-&gt;name, <span class="text-emerald-400">// Auto-complete IDE 100%!</span>
        'email' =&gt; $data-&gt;email,
    ]);
}</CodeBlock>
          <ul class="space-y-1.5 text-slate-600 list-disc pl-4 mt-3">
            <li><strong>Full IDE Auto-complete:</strong> Menulis <code class="font-mono text-emerald-700">$data-&gt;</code> langsung memunculkan saran properti.</li>
            <li><strong>Data Immutable (Readonly):</strong> Data aman dari perubahan tidak disengaja di layer bisnis.</li>
            <li><strong>Sangat Mudah Di-unit test:</strong> Tinggal buat <code class="font-mono text-emerald-700">new UserData(...)</code> tanpa memoles HTTP request.</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's Form Request &amp; DTO</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan melempar array mentah <code class="font-mono text-red-700">$request-&gt;all()</code> atau <code class="font-mono text-red-700">$request-&gt;validated()</code> langsung ke Service/Action karena rawan salah ketik key (*typo*) dan tidak ada *type safety* pada IDE.</DoDontBox>
        <DoDontBox type="do">Gunakan Form Request untuk validasi HTTP, lalu kemas hasilnya ke dalam kelas DTO bertipe <code class="font-mono text-emerald-700">readonly</code> agar aman dari mutasi data dan mudah di-refactor.</DoDontBox>
      </div>
    </div>
  </section>
</template>