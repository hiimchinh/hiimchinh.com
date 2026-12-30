import type { Locale } from "@/utils/locale-posts";

/**
 * What running AI agents taught me, one number each. The number must appear in
 * the post it opens (tests/build-output.test.ts).
 */
export const findings: {
  slug: string;
  value: string;
  text: Record<Locale, string>;
}[] = [
  {
    slug: "claude-code-hook-blocks-git-commit-all",
    value: "40 times",
    text: {
      en: "My agents tried a git command I had forbidden. Writing the rule down did not stop them; a 30-line hook refused every try.",
      vi: "Có lệnh git mình đã cấm rồi mà agent vẫn cứ cố chạy. Ghi luật ra thôi thì không ổn, phải có cái hook 30 dòng chặn mới được.",
    },
  },
  {
    slug: "git-freshness-hook-silent-on-new-host",
    value: "55 days",
    text: {
      en: "A safety check did nothing after I moved servers, and nobody noticed. It looked for ~/Work; the new server had ~/work.",
      vi: "Chuyển server xong thì có một bước kiểm tra nằm im luôn mà không ai biết. Tại nó cứ tìm ~/Work, còn server mới lại là ~/work.",
    },
  },
  {
    slug: "agent-runs-my-cloudflare-account",
    value: "184",
    text: {
      en: "An agent took that many actions on my Cloudflare account in five weeks. 23 needed my approval, and an exposed token had to be replaced.",
      vi: "Agent làm trên tài khoản Cloudflare của mình trong tầm 5 tuần. 23 việc trong đó là phải có mình duyệt. Có lần lộ cả token nên phải thay luôn.",
    },
  },
  {
    slug: "claude-code-prompt-cache-ttl-cost",
    value: "48.3%",
    text: {
      en: "My main thread's input would have cost that much more with the shorter prompt cache. I replayed 49 days of transcripts before changing anything.",
      vi: "Là phần tiền input của luồng chính tăng thêm nếu đổi sang prompt cache ngắn hơn. Mình tính thử trên 49 ngày dùng thật chứ không đoán.",
    },
  },
];
