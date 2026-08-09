<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-sky-600 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-sky-600/30">17</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">Eloquent Lanjutan (Scopes, Accessors, Casting)</h2>
        <p class="text-sm text-slate-500">Menulis Model Eloquent yang bersih, reusable, dan kuat untuk query kompleks</p>
      </div>
    </div>

    <InfoBox tone="sky600">
      <template #label>⚡ Kapan Menggunakan Eloquent Lanjutan?</template>
      Gunakan query scopes untuk membungkus filter berulang, accessor/mutator untuk mengubah bentuk atribut saat dibaca/ditulis, serta Eloquent casting untuk otomatis mengonversi tipe data (misal: array, enum, tanggal, boolean) dari database.
    </InfoBox>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Konsep Inti Eloquent Lanjutan</h3>
      <p class="text-slate-600 text-sm mb-4">
        Model dapat menampung <code class="font-mono text-sky-600">query scopes</code> (menggunakan prefix <code class="font-mono">scope</code>), menjaga mutasi data lewat <code class="font-mono">accessor</code> &amp; <code class="font-mono">mutator</code>, dan menentukan <code class="font-mono">$casts</code> agar nilai kolom dikonversi otomatis ke tipe PHP.
      </p>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CodeBlock filename="app/Models/Post.php" badge="Query Scope &amp; Cast" badge-class="text-sky-600">&lt;?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use App\Enums\PostStatus;

class Post extends Model
{
    <span class="text-slate-500">// Scope lokal untuk filter "draft"</span>
    public function scopeDraft(Builder $query): Builder
    {
        return $query-&gt;where('status', PostStatus::Draft);
    }

    <span class="text-slate-500">// Accessor: format judul menjadi title-case</span>
    protected function title(): Attribute
    {
        return Attribute::make(
            get: fn (string $value) =&gt; ucwords($value),
        );
    }

    protected $casts = [
        <span class="text-slate-500">// Otomatis konversi ke enum &amp; array</span>
        'status' =&gt; PostStatus::class,
        'tags'   =&gt; 'array',
    ];
}</CodeBlock>
        <CodeBlock filename="app/Http/Controllers/PostController.php" badge="Controller" badge-class="text-slate-500">&lt;?php

$drafts = Post::draft()
    -&gt;where('published_at', '&lt;=', now())
    -&gt;latest()
    -&gt;get();

<span class="text-slate-500">// $post-&gt;title otomatis title-case via Accessor</span>
<span class="text-slate-500">// $post-&gt;status adalah instance PostStatus (enum)</span>
echo $post-&gt;status-&gt;value;</CodeBlock>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's Eloquent Lanjutan</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan menyimpan logika filter Eloquent berulang langsung di Controller; itu menyulitkan reuse &amp; pengujian.</DoDontBox>
        <DoDontBox type="do">Gunakan <code class="font-mono text-emerald-700">query scope</code> untuk filter yang dipakai berkali-kali dan <code class="font-mono text-emerald-700">$casts</code> untuk konversi tipe otomatis agar Model konsisten.</DoDontBox>
      </div>
    </div>
  </section>
</template>