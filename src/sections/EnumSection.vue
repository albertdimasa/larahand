<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-lime-600 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-lime-600/30">21</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">PHP Enums (Backed Enum &amp; Eloquent Cast)</h2>
        <p class="text-sm text-slate-500">Mengganti string ajaib dengan tipe data enum yang aman dan kuat di PHP</p>
      </div>
    </div>

    <InfoBox tone="lime">
      <template #label>⚡ Kapan Menggunakan Enum?</template>
      Gunakan backed enum untuk mengkategorikan nilai yang terbatas dan didefinisikan (misal: status pesanan, tipe akun, peran), menggantikan konstant string <code class="font-mono">const</code> yang rentan typo. Enum di-cast langsung pada Eloquent <code class="font-mono">$casts</code> agar kolom database selalu bernilai enum yang valid.
    </InfoBox>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Struktur Folder &amp; Pembuatan</h3>
      <div class="max-w-2xl space-y-4">
        <div class="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
          <div>
            <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2">Artisan Generation</h4>
            <p class="text-xs text-slate-600 leading-relaxed mb-4">
              Sejak Laravel 9.16+, enum dapat dibuat dengan perintah bawaan yang menghasilkan file <code class="font-mono">app/Enums/PostStatus.php</code>.
            </p>
          </div>
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-100 font-mono text-xs text-slate-700">
            php artisan make:enum PostStatus
          </div>
        </div>
        <CodeBlock title="Directory Structure">app/
├── Enums/
│   ├── PostStatus.php
│   └── UserRole.php
├── Models/
│   └── Post.php</CodeBlock>
      </div>
    </div>

    <div>
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Contoh Syntax Implementasi</h3>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CodeBlock filename="app/Enums/PostStatus.php" badge="Backed Enum" badge-class="text-lime-600">&lt;?php

namespace App\Enums;

enum PostStatus: string
{
    case Draft = 'draft';
    case Published = 'published';
    case Archived = 'archived';

    <span class="text-slate-500">// Helper label untuk tampilan user</span>
    public function label(): string
    {
        return match ($this) {
            self::Draft =&gt; 'Draf',
            self::Published =&gt; 'Tayang',
            self::Archived =&gt; 'Diarsipkan',
        };
    }
}</CodeBlock>
        <CodeBlock filename="app/Models/Post.php" badge="Eloquent Cast" badge-class="text-slate-500">&lt;?php

namespace App\Models;

use App\Enums\PostStatus;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Post extends Model
{
    protected $casts = [
        <span class="text-slate-500">// Auto-konversi kolom ke enum</span>
        'status' =&gt; PostStatus::class,
    ];

    <span class="text-slate-500">// Filter: $post status sekarang adalah PostStatus asli</span>
    public function scopePublished(Builder $query): Builder
    {
        return $query-&gt;where('status', PostStatus::Published);
    }
}</CodeBlock>
      </div>
    </div>

    <div class="mt-10">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Menggunakan Enum di Controller</h3>
      <div class="grid grid-cols-1 gap-6 max-w-2xl">
        <CodeBlock filename="app/Http/Controllers/PostController.php" badge="Controller" badge-class="text-slate-500">&lt;?php

use App\Enums\PostStatus;
use Illuminate\Validation\Rule;

public function store(Request $request)
{
    $validated = $request-&gt;validate([
        'status' =&gt; 'sometimes|' . Rule::enum(PostStatus::class),
    ]);

    <span class="text-slate-500">// Amankan input: fallback bila bukan case valid</span>
    $status = PostStatus::tryFrom($request-&gt;input('status', 'draft'))
                ?? PostStatus::Draft;

    <span class="text-slate-500">// Eloquent cast menyimpan enum sebagai nilai 'string'</span>
    return Post::create($validated + [
        'status' =&gt; $status,
    ]);
}</CodeBlock>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's PHP Enums</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan memakai string mentah seperti <code class="font-mono text-red-700">'draft'</code> tersebar di aplikasi atau mendefinisikan enum yang terlalu banyak method bisnis (God Enum).</DoDontBox>
        <DoDontBox type="do">Gunakan <code class="font-mono text-emerald-700">tryFrom()</code> untuk input tidak tepercaya dan cast enum di Model agar database menghasilkan nilai yang konsisten.</DoDontBox>
      </div>
    </div>
  </section>
</template>