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
      vi: "Agent của mình cố chạy một lệnh git đã bị cấm. Viết luật ra không cản được chúng; một hook 30 dòng thì chặn được hết.",
    },
  },
  {
    slug: "git-freshness-hook-silent-on-new-host",
    value: "55 days",
    text: {
      en: "A safety check did nothing after I moved servers, and nobody noticed. It looked for ~/Work; the new server had ~/work.",
      vi: "Một bước kiểm tra an toàn không chạy sau khi mình chuyển server mà không ai biết. Nó tìm ~/Work, còn server mới là ~/work.",
    },
  },
  {
    slug: "agent-runs-my-cloudflare-account",
    value: "184",
    text: {
      en: "An agent took that many actions on my Cloudflare account in five weeks. 23 needed my approval, and an exposed token had to be replaced.",
      vi: "Một agent đã làm chừng đó thao tác trên tài khoản Cloudflare của mình trong năm tuần. 23 thao tác cần mình duyệt, và có lần token bị lộ phải thay.",
    },
  },
  {
    slug: "claude-code-prompt-cache-ttl-cost",
    value: "48.3%",
    text: {
      en: "My main thread's input would have cost that much more with the shorter prompt cache. I replayed 49 days of transcripts before changing anything.",
      vi: "Chi phí input của luồng chính sẽ tăng chừng đó nếu mình đổi sang prompt cache ngắn hơn. Mình tính lại trên 49 ngày transcript trước khi đổi gì.",
    },
  },
];
