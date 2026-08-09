<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-violet-600 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-violet-600/30">20</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">Notifications &amp; Mail</h2>
        <p class="text-sm text-slate-500">Mengirim email &amp; notifikasi multi-channel dengan dukungan queue</p>
      </div>
    </div>

    <InfoBox tone="violet">
      <template #label>⚡ Kapan Menggunakan Notification?</template>
      Gunakan Laravel Notification untuk memberi tahu pengguna ke berbagai channel sekaligus (email, SMS, database, Slack) dengan satu class, dan Mailable untuk mengirim email transaksional dengan view <code class="font-mono">.blade.php</code>.
    </InfoBox>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Contoh Mailable &amp; Notification</h3>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CodeBlock filename="app/Mail/WelcomeMail.php" badge="Mailable" badge-class="text-violet-600">&lt;?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;

class WelcomeMail extends Mailable implements ShouldQueue
{
    use Queueable;

    public function __construct(public $user) {}

    public function build(): self
    {
        return $this-&gt;from('no-reply@example.com')
                    -&gt;subject('Selamat Datang')
                    -&gt;view('emails.welcome');
    }
}</CodeBlock>
        <CodeBlock filename="app/Notifications/UserWelcome.php" badge="Notification" badge-class="text-violet-600">&lt;?php

namespace App\Notifications;

use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\MailMessage;

class UserWelcome extends Notification
{
    public function via($notifiable)
    {
        return ['mail', 'database'];
    }

    public function toMail($notifiable)
    {
        return (new MailMessage)
            -&gt;subject('Selamat Datang!')
            -&gt;line('Akun Anda berhasil dibuat.')
            -&gt;action('Mulai Jelajah', url('/'));
    }

    public function toArray($notifiable)
    {
        return ['message' =&gt; 'Akun Anda berhasil dibuat.'];
    }
}</CodeBlock>
      </div>
    </div>

    <div>
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Mengirim &amp; On-Demand</h3>
      <div class="max-w-2xl space-y-4">
        <div class="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
          <div>
            <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2">Queue Support</h4>
            <p class="text-xs text-slate-600 leading-relaxed">
              Implementasikan <code class="font-mono">ShouldQueue</code> agar email tidak menghambat respons HTTP. Atau gunakan trait <code class="font-mono">Queueable</code> pada Mailable dan kirim lewat queue worker.
            </p>
          </div>
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-100 font-mono text-xs text-slate-700">
            Mail::to($user)-&gt;queue(new WelcomeMail($user));
          </div>
        </div>
        <CodeBlock title="Send">use App\Mail\WelcomeMail;
use App\Notifications\UserWelcome;

<span class="text-slate-500">// Melalui Model yang implements Notification</span>
$user-&gt;notify(new UserWelcome);

<span class="text-slate-500">// Mengirim Mailable langsung + antrean</span>
Mail::to($user-&gt;email)-&gt;send(new WelcomeMail($user));

<span class="text-slate-500">// On-demand (tanpa Model)</span>
Notification::route('mail', 'guest@example.com')-&gt;notify(new UserWelcome);</CodeBlock>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's Notification &amp; Mail</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan mengirim email sinkron di dalam request saat traffic besar karena akan memperlambat respons.</DoDontBox>
        <DoDontBox type="do">Gunakan <code class="font-mono text-emerald-700">shouldQueue()</code> atau Mail queueable dan hubungkan ke Redis untuk pengiriman yang cepat.</DoDontBox>
      </div>
    </div>
  </section>
</template>