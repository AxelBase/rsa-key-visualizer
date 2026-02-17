<!-- src/routes/terms/+page.svelte -->
<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms and Conditions | RSA Key Visualizer</title>
  <meta name="description" content="Understand the terms governing use of the RSA Key Visualizer, an educational tool provided as-is with no warranties." />
  <meta property="og:title" content="Terms and Conditions | RSA Key Visualizer" />
  <meta property="og:description" content="Understand the terms governing use of the RSA Key Visualizer, an educational tool provided as-is with no warranties." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Terms and Conditions</p>
  </div>

  <article class="prose">
    <h1>Terms and Conditions</h1>

    <p class="post-meta">Effective Date: February 17, 2026</p>

    <h2>1. Acceptance of Terms</h2>
    <p>By accessing or using the <strong>RSA Key Visualizer</strong> (the “Tool”), you agree to be bound by these Terms and Conditions (“Terms”). If you do not agree with any part of these Terms, you must not use the Tool. These Terms constitute a legally binding agreement between you and the maintainer of the Tool.</p>

    <h2>2. Description of the Tool</h2>
    <p>The RSA Key Visualizer is a free, open-source, static web application intended solely for <strong>educational purposes</strong>. It allows users to input small prime numbers, visualize RSA key generation, perform basic encryption and decryption demonstrations, and explore modular arithmetic concepts in a browser-based environment. The Tool is hosted on GitHub Pages and runs entirely client-side.</p>

    <h2>3. Permitted Use</h2>
    <p>You may use the Tool for personal, non-commercial, educational purposes only. You are allowed to:</p>
    <ul>
      <li>Access and interact with the visualizations</li>
      <li>Enter small demonstration values to learn RSA mathematics</li>
      <li>Share links to the Tool or screenshots for teaching purposes</li>
    </ul>

    <p>You may <strong>not</strong>:</p>
    <ul>
      <li>Use the Tool for any real-world cryptographic operations or security-sensitive tasks</li>
      <li>Attempt to reverse-engineer, scrape, or misuse the client-side code for malicious purposes</li>
      <li>Imply that the Tool provides production-grade cryptographic security</li>
    </ul>

    <h2>4. No Professional Advice</h2>
    <p>The RSA Key Visualizer is <strong>not</strong> a cryptographic library, security tool, or substitute for professional cryptographic advice. It uses deliberately small numbers to illustrate concepts and is unsuitable for protecting real data. <strong>Do not use the Tool or any output from it to secure communications, store secrets, or perform actual encryption</strong>. Real RSA implementations require secure random prime generation, proper padding, key sizes of at least 2048 bits, and adherence to current standards.</p>

    <h2>5. Disclaimers and Limitation of Liability</h2>
    <p>The Tool is provided <strong>“as is”</strong> and <strong>“as available”</strong> without warranties of any kind, express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement.</p>

    <p>In no event shall the maintainer be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use the Tool, even if advised of the possibility of such damages.</p>

    <h2>6. Intellectual Property</h2>
    <p>The RSA Key Visualizer is released under an open-source license (MIT or equivalent – see the repository). You may view, fork, or contribute to the source code in accordance with that license. All educational content and explanations are provided for non-commercial use.</p>

    <h2>7. Changes to the Terms</h2>
    <p>We reserve the right to modify these Terms at any time. Changes will be posted on this page with an updated effective date. Your continued use of the Tool after such changes constitutes acceptance of the revised Terms.</p>

    <h2>8. Governing Law</h2>
    <p>These Terms shall be governed by the laws of the jurisdiction where the maintainer resides, without regard to conflict of law principles.</p>

    <h2>9. Contact</h2>
    <p>For questions about these Terms, please open an issue on the project’s GitHub repository.</p>

    <p class="italic-note">The RSA Key Visualizer exists to <strong>teach</strong> RSA mathematics — not to provide secure cryptography. Use responsibly and always verify security-critical implementations with current best practices.</p>
  </article>
</div>

<style>
  .post-layout {
    max-width: 820px;
    margin: 0 auto;
    padding: 2.5rem 1rem 5rem;
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 2rem;
    font-size: 0.95rem;
    color: var(--color-text-muted);
  }

  .breadcrumbs a {
    color: var(--brand-curry);
    text-decoration: none;
    transition: color 0.25s ease;
  }

  .breadcrumbs a:hover {
    color: var(--brand-curry-hover);
    text-decoration: underline;
  }

  .breadcrumbs span,
  .breadcrumbs p {
    margin: 0;
    color: var(--color-text-muted);
  }

  .prose {
    line-height: 1.85;
    color: var(--color-text-main);
    font-size: 1.08rem;
  }

  .prose .post-meta {
    color: var(--color-text-muted);
    font-size: 0.95rem;
    margin-bottom: 2.5rem;
    border-bottom: 1px solid var(--glass-border);
    padding-bottom: 1.25rem;
    font-style: italic;
  }

  .prose h1 {
    font-size: 2.6rem;
    font-weight: 700;
    margin-bottom: 1.25rem;
    background: linear-gradient(135deg, var(--brand-curry), #d4c402);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .prose h2 {
    font-size: 2rem;
    font-weight: 600;
    margin: 3.25rem 0 1.25rem;
    color: var(--brand-curry);
    border-bottom: 1px solid var(--glass-border);
    padding-bottom: 0.75rem;
  }

  .prose p {
    margin-bottom: 1.5rem;
    color: var(--color-text-main);
  }

  .prose ul {
    list-style: none;
    padding-left: 1.8rem;
    margin: 1.5rem 0;
  }

  .prose ul li {
    position: relative;
    margin-bottom: 0.85rem;
    color: var(--color-text-main);
  }

  .prose ul li::before {
    content: "→";
    color: var(--brand-curry);
    position: absolute;
    left: -1.6rem;
    font-weight: 600;
  }

  .prose .italic-note {
    font-style: italic;
    color: var(--color-text-muted);
    text-align: center;
    margin: 4rem 0 1.5rem;
    font-size: 1.05rem;
    border-top: 1px dashed var(--glass-border);
    padding-top: 1.5rem;
  }

  /* Mobile readability */
  @media (max-width: 768px) {
    .post-layout {
      padding: 1.5rem 0.75rem 4rem;
    }
    .prose h1 {
      font-size: 2.2rem;
    }
    .prose h2 {
      font-size: 1.8rem;
    }
  }
</style>