export type EmailCodePurpose = 'register' | 'login' | 'reset_password' | 'bind_email';

export interface SendCodeResult {
  ok: boolean;
  provider?: 'resend' | 'smtp_webhook' | 'dev_console';
  error?: string;
}

const PURPOSE_META: Record<EmailCodePurpose, { subject: string; heading: string; intro: string }> = {
  register: {
    subject: '【软件测评君】您的注册验证码',
    heading: '欢迎加入软件测评君',
    intro: '请使用以下 6 位验证码完成邮箱注册，验证码 10 分钟内有效：',
  },
  login: {
    subject: '【软件测评君】您的登录验证码',
    heading: '邮箱验证码登录',
    intro: '请使用以下 6 位验证码免密登录软件测评君，验证码 10 分钟内有效：',
  },
  reset_password: {
    subject: '【软件测评君】重置登录密码验证码',
    heading: '重置账户密码',
    intro: '您正在申请重置软件测评君登录密码，请使用以下 6 位验证码，10 分钟内有效：',
  },
  bind_email: {
    subject: '【软件测评君】绑定邮箱验证码',
    heading: '绑定邮箱地址',
    intro: '请使用以下 6 位验证码完成邮箱绑定，验证码 10 分钟内有效：',
  },
};

export function isEmailDeliveryConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() ||
      process.env.SMTP_WEBHOOK_URL?.trim() ||
      process.env.NODE_ENV !== 'production',
  );
}

function getRelayConfig(): { url: string; secret: string } | null {
  const url = (process.env.OAUTH_RELAY_URL || '').trim().replace(/\/+$/, '');
  const secret = (process.env.OAUTH_RELAY_SECRET || '').trim();
  if (!url || !secret) return null;
  return { url, secret };
}

function buildEmailHtml(purpose: EmailCodePurpose, code: string): string {
  const meta = PURPOSE_META[purpose];
  return `<!doctype html>
<html lang="zh-CN">
<body style="margin:0;padding:36px 16px;background:#FFFFFF;color:#242424;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Hiragino Sans GB','Microsoft YaHei',sans-serif;">
  <div style="max-width:480px;margin:0 auto;border:1px solid #F2F2F2;border-radius:6px;padding:36px 32px;background:#FFFFFF;">
    <div style="font-size:12px;font-weight:600;color:#6B6B6B;letter-spacing:0.04em;padding-bottom:16px;border-bottom:1px solid #F2F2F2;">
      软件测评君 · 邮箱安全验证码
    </div>
    <h1 style="margin:20px 0 8px;font-size:22px;line-height:30px;color:#242424;font-weight:700;letter-spacing:-0.02em;">
      ${meta.heading}
    </h1>
    <p style="margin:0 0 24px;font-size:15px;line-height:24px;color:#6B6B6B;">
      ${meta.intro}
    </p>
    <div style="background:#F9F9F9;border:1px solid #E5E5E5;border-radius:6px;padding:22px 16px;text-align:center;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:32px;line-height:38px;font-weight:700;letter-spacing:10px;color:#242424;">
      ${code}
    </div>
    <p style="margin:20px 0 0;font-size:13px;line-height:20px;color:#242424;">
      此验证码 <strong>10 分钟内有效</strong>，仅限本次操作使用。
    </p>
    <p style="margin:12px 0 0;font-size:12px;line-height:19px;color:#6B6B6B;padding-top:16px;border-top:1px solid #F2F2F2;">
      如果这不是您的本人操作，请安全忽略此邮件，切勿将验证码泄露给他人。<br />
      软件测评君 · <a href="https://appcpj.com" style="color:#6B6B6B;text-decoration:underline;">appcpj.com</a>
    </p>
  </div>
</body>
</html>`;
}

async function postResendEmail(payload: {
  from: string;
  to: string[];
  subject: string;
  html: string;
  text: string;
}, resendKey: string): Promise<Response> {
  const body = JSON.stringify(payload);
  try {
    return await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body,
      signal: AbortSignal.timeout(5_000),
    });
  } catch (directErr) {
    const relay = getRelayConfig();
    if (!relay) {
      throw directErr;
    }
    console.warn(
      '[mailer:resend] direct fetch to api.resend.com failed, retrying via OAuth relay (/resend/emails):',
      directErr instanceof Error ? directErr.message : directErr,
    );
    return fetch(`${relay.url}/resend/emails`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'x-relay-secret': relay.secret,
        'Content-Type': 'application/json',
      },
      body,
      signal: AbortSignal.timeout(10_000),
    });
  }
}

export async function sendVerificationEmail(params: {
  to: string;
  code: string;
  purpose: EmailCodePurpose;
}): Promise<SendCodeResult> {
  const { to, code, purpose } = params;
  const meta = PURPOSE_META[purpose];
  const from = (process.env.MAIL_FROM || '软件测评君 <noreply@appcpj.com>').trim();
  const html = buildEmailHtml(purpose, code);
  const text = `软件测评君 · 邮箱安全验证码\n\n${meta.heading}\n\n${meta.intro}\n\n验证码：${code}\n\n此验证码 10 分钟内有效。如非本人操作请忽略此邮件。`;

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      const res = await postResendEmail(
        {
          from,
          to: [to],
          subject: meta.subject,
          html,
          text,
        },
        resendKey,
      );
      if (!res.ok) {
        const errBody = await res.text().catch(() => '');
        console.error('[mailer:resend] failed:', res.status, errBody);
        return { ok: false, error: '验证码邮件发送失败，请稍后重试' };
      }
      return { ok: true, provider: 'resend' };
    } catch (err) {
      console.error('[mailer:resend] network error:', err);
      return { ok: false, error: '邮件服务连接异常，请稍后重试' };
    }
  }

  const webhookUrl = process.env.SMTP_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      const webhookToken = process.env.SMTP_WEBHOOK_TOKEN?.trim();
      if (webhookToken) {
        headers.Authorization = `Bearer ${webhookToken}`;
      }
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          from,
          to,
          subject: meta.subject,
          html,
          text,
          code,
          purpose,
        }),
      });
      if (!res.ok) {
        const errBody = await res.text().catch(() => '');
        console.error('[mailer:webhook] failed:', res.status, errBody);
        return { ok: false, error: '验证码邮件发送失败，请稍后重试' };
      }
      return { ok: true, provider: 'smtp_webhook' };
    } catch (err) {
      console.error('[mailer:webhook] network error:', err);
      return { ok: false, error: '邮件服务连接异常，请稍后重试' };
    }
  }

  if (process.env.NODE_ENV !== 'production') {
    console.info(`[mailer:dev] Verification email -> to=${to} purpose=${purpose} code=${code}`);
    return { ok: true, provider: 'dev_console' };
  }

  return {
    ok: false,
    error: '邮件验证码通道尚未配置发信密钥，请直接使用「邮箱 + 密码」注册或登录',
  };
}
