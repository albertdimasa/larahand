<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-fuchsia-600 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-fuchsia-600/30">13</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">API Response &amp; Eloquent Resources</h2>
        <p class="text-sm text-slate-500">Transformasi data Eloquent via API Resources &amp; standardisasi format JSON Envelope</p>
      </div>
    </div>

    <InfoBox tone="fuchsia">
      <template #label>⚡ Mengapa Membutuhkan API Resource &amp; Response Envelope?</template>
      Mere-turn Eloquent Model secara mentah (<code class="font-mono text-fuchsia-600">return $user;</code>) sangat berbahaya karena bisa menyingkap data sensitif (<code class="font-mono text-fuchsia-600">password</code>, <code class="font-mono text-fuchsia-600">remember_token</code>). Dengan <strong>API Resources (JsonResource)</strong> dan <strong>Standard Response Trait</strong>, keluaran JSON API terenkapsulasi rapi dengan format struktur terstandar di seluruh endpoint.
    </InfoBox>

    <div class="space-y-8 mb-12">
      <div>
        <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-3">1. Eloquent API Resource (<code class="font-mono text-xs text-fuchsia-600">app/Http/Resources/UserResource.php</code>)</h3>
        <CodeBlock>&lt;?php

namespace App\Http\Resources;

use App\Http\Resources\PostResource;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'         =&gt; $this-&gt;id,
            'name'       =&gt; $this-&gt;name,
            'email'      =&gt; $this-&gt;email,
            'role'       =&gt; $this-&gt;role,
            <span class="text-slate-500">// Format tanggal ISO-8601</span>
            'created_at' =&gt; $this-&gt;created_at?-&gt;toISOString(),
            <span class="text-slate-500">// Muat relasi hanya jika ter-eager load (Lazy Load Protection)</span>
            'posts'      =&gt; PostResource::collection($this-&gt;whenLoaded('posts')),
        ];
    }
}</CodeBlock>
      </div>

      <div>
        <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-3">2. Trait Standardized Response Envelope (<code class="font-mono text-xs text-fuchsia-600">app/Traits/ApiResponse.php</code>)</h3>
        <CodeBlock>&lt;?php

namespace App\Traits;

use Illuminate\Http\JsonResponse;

trait ApiResponse
{
    protected function successResponse(mixed $data = null, string $message = 'Success', int $code = 200): JsonResponse
    {
        return response()-&gt;json([
            'success' =&gt; true,
            'message' =&gt; $message,
            'data'    =&gt; $data,
        ], $code);
    }

    protected function errorResponse(string $message = 'Error', int $code = 400, mixed $errors = null): JsonResponse
    {
        return response()-&gt;json([
            'success' =&gt; false,
            'message' =&gt; $message,
            'errors'  =&gt; $errors,
        ], $code);
    }
}</CodeBlock>
      </div>

      <div>
        <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-3">3. Penggunaan Bersih di API Controller</h3>
        <CodeBlock>&lt;?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Http\Resources\UserResource;
use App\Traits\ApiResponse;

class UserController extends Controller
{
    use ApiResponse;

    public function show(User $user)
    {
        <span class="text-slate-500">// Transformasi Eloquent Model via Resource &amp; kemas dalam Envelope terstandar</span>
        return $this-&gt;successResponse(
            new UserResource($user-&gt;load('posts')),
            'Data detail user berhasil diambil'
        );
    }
}</CodeBlock>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's API Response &amp; Resources</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan mereturn Model Eloquent mentah (<code class="font-mono text-red-700">return $user;</code>) karena rawan membocorkan kolom rahasia dan menghasilkan format JSON yang berbeda-beda antar endpoint.</DoDontBox>
        <DoDontBox type="do">Bungkus keluaran data Eloquent menggunakan **API Resources** (<code class="font-mono text-emerald-700">JsonResource</code>) dan gunakan Trait **API Response Envelope** agar format JSON (<code class="font-mono text-emerald-700">success, message, data, errors</code>) seragam di seluruh aplikasi.</DoDontBox>
      </div>
    </div>
  </section>
</template>