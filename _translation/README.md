# Homepage language switch

Edit the English homepage in `_pages/about.md`. Navigation and profile text come from the existing Jekyll data and configuration. Clicking 中文 fetches the current English homepage through the translation Worker and calls Qwen. Clicking EN restores the original text in place.

## Deploy the translation endpoint

From this directory, install the dependencies with `npm ci`. Deploy the Worker with `npx wrangler deploy` from an authorized Cloudflare account. Set `DASHSCOPE_API_KEY` through `npx wrangler secret put DASHSCOPE_API_KEY` using the Qwen credential. The GitHub Actions secret with the same name is available to GitHub Actions and must be provisioned separately in Cloudflare.

Set `translation_endpoint` in `_config.yml` to the deployed HTTPS Worker URL, including its root path. After the English homepage is published, check both language buttons on the live site. The Worker only translates content fetched from the published English homepage and applies a per-visitor rate limit.
