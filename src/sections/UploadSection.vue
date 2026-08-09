<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-orange-600 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-orange-600/30">18</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">File Upload &amp; Storage</h2>
        <p class="text-sm text-slate-500">Menangani upload berkas, validasi, dan abstraksi penyimpanan aman</p>
      </div>
    </div>

    <InfoBox tone="orange600">
      <template #label>⚡ Kapan Menggunakan Storage?</template>
      Gunakan Laravel Filesystem untuk mengabstraksi penyimpanan file seperti profile picture, document, dan attachment — dengan driver Local, Public, atau S3 yang bisa diganti hanya lewat konfigurasi <code class="font-mono">config/filesystems.php</code>.
    </InfoBox>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Struktur Folder &amp; Driver</h3>
      <div class="max-w-2xl space-y-4">
        <div class="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
          <div>
            <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2">Driver Tersedia</h4>
            <p class="text-xs text-slate-600 leading-relaxed mb-4">
              <code class="font-mono">public</code> (disimpan di <code class="font-mono">storage/app/public</code> dan ditautkan ke <code class="font-mono">public/storage</code>), <code class="font-mono">local</code> (privat), dan <code class="font-mono">s3</code> (Amazon S3).
            </p>
          </div>
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-100 font-mono text-xs text-slate-700">
            php artisan storage:link
          </div>
        </div>
        <CodeBlock title="Storage Structure">storage/
├── app/
│   ├── public/   <span class="text-slate-500"># upload file publik (tembus web)</span>
│   └── private/  <span class="text-slate-500"># akses terproteksi</span>
└── logs/</CodeBlock>
      </div>
    </div>

    <div>
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Contoh Syntax Upload &amp; Validasi</h3>
      <div class="grid grid-cols-1 gap-6 max-w-2xl">
        <CodeBlock filename="app/Http/Controllers/ProfileController.php" badge="Upload &amp; Store" badge-class="text-orange-600">&lt;?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

public function updateAvatar(Request $request)
{
    $validated = $request-&gt;validate([
        'avatar' =&gt; 'required|file|image|max:2048',
    ]);

    <span class="text-slate-500">// Simpan ke disk public, path acak aman</span>
    $path = $validated['avatar']-&gt;store('avatars', 'public');

    <span class="text-slate-500">// URL publik untuk diakses browser</span>
    $url = Storage::url($path);

    return response()-&gt;json(['url' =&gt; $url]);
}</CodeBlock>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's File Upload</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan menyimpan file di bawah <code class="font-mono">public/</code> langsung dan jangan men-download file tanpa validasi ekstensi/mime untuk mencegah RCE.</DoDontBox>
        <DoDontBox type="do">Selalu validasi tipe &amp; ukuran, simpan lewat <code class="font-mono text-emerald-700">Storage::disk()</code>, dan gunakan <code class="font-mono text-emerald-700">Route::get('/storage/{file}')</code> untuk file privat.</DoDontBox>
      </div>
    </div>
  </section>
</template>