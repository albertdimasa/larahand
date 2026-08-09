<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-cyan-600 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-cyan-600/30">7</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">Laravel &amp; PHP Reflection API</h2>
        <p class="text-sm text-slate-500">Mekanisme di balik layar auto-wiring dan inspeksi kelas otomatis pada Laravel</p>
      </div>
    </div>

    <InfoBox tone="cyan">
      <template #label>⚡ Apa Itu Reflection di Laravel?</template>
      PHP Reflection API (melalui kelas seperti <code class="font-mono text-cyan-700">ReflectionClass</code> dan <code class="font-mono text-cyan-700">ReflectionParameter</code>) memungkinkan Laravel untuk "merefleksikan" atau mendeteksi struktur internal kelas, constructor, method, dan type-hint secara runtime. Inilah rahasia bagaimana Laravel mampu melakukan <strong>auto-wiring</strong> tanpa konfigurasi manual.
    </InfoBox>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Cara Kerja Auto-Wiring Laravel via Reflection</h3>
      <p class="text-slate-600 text-sm mb-4">
        Saat Anda meminta objek dari Service Container (misalnya melalui Controller), Laravel memeriksa apakah kelas tersebut memiliki constructor. Jika ada, Laravel menggunakan Reflection untuk membaca semua parameter constructor dan otomatis menginstansiasikannya.
      </p>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CodeBlock filename="Simulasi Auto-Wiring Sederhana" badge="Reflection Engine" badge-class="text-cyan-600">&lt;?php

<span class="text-slate-500">// Contoh bagaimana Laravel merefleksikan kelas</span>
$reflector = new ReflectionClass(UserController::class);

<span class="text-slate-500">// Mengecek apakah kelas memiliki constructor</span>
$constructor = $reflector->getConstructor();

if ($constructor) {
    <span class="text-slate-500">// Membaca seluruh parameter constructor</span>
    $parameters = $constructor->getParameters();
    
    foreach ($parameters as $param) {
        <span class="text-slate-500">// Membaca type-hint (misal: UserService)</span>
        $type = $param->getType();
        $className = $type->getName();
        
        <span class="text-slate-500">// Instansiasi otomatis dependensi</span>
        $dependency = new $className();
    }
}</CodeBlock>
        <div class="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
          <div>
            <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2">Mengapa Ini Penting Diketahui?</h4>
            <ul class="text-xs text-slate-600 leading-relaxed space-y-2 list-disc pl-4">
              <li>Memahami penyebab error <code class="font-mono text-cyan-700">Target class [X] does not exist</code> saat type-hint tidak dapat di-resolve.</li>
              <li>Membuat arsitektur <em>Plugin</em> atau <em>Package</em> kustom yang dapat menganalisis Class Attribute/Annotation secara dinamis.</li>
              <li>Memahami performa Laravel (Laravel melakukan caching container resolution agar proses Reflection ini tidak memperlambat aplikasi).</li>
            </ul>
          </div>
          <div class="p-3 bg-cyan-50 rounded-xl border border-cyan-100 font-mono text-xs text-cyan-900 mt-4">
            💡 <strong>Info:</strong> Fitur Attributes di PHP 8+ diproses menggunakan method <code class="font-mono text-cyan-700">$reflector->getAttributes()</code>.
          </div>
        </div>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's Laravel Reflection</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan memanggil PHP Reflection API secara manual secara berulang kali di dalam loop atau request kritis (seperti <code class="font-mono text-red-700">new ReflectionClass()</code>), karena operasi ini relatif lambat dan harus dikonsumsi lewat Service Container bawaan Laravel.</DoDontBox>
        <DoDontBox type="do">Biarkan Service Container Laravel yang menangani inspeksi Reflection secara otomatis melalui type-hinting, atau gunakan Reflection hanya saat membangun package/framework kustom yang memerlukan dynamic metadata scanning.</DoDontBox>
      </div>
    </div>
  </section>
</template>