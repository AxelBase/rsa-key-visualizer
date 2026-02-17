<!-- src/routes/privacy/+page.svelte -->
<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | RSA Key Visualizer</title>
  <meta name="description" content="Read how the RSA Key Visualizer protects your privacy with its fully client-side, no-data-collection design." />
  <meta property="og:title" content="Privacy Policy | RSA Key Visualizer" />
  <meta property="og:description" content="Read how the RSA Key Visualizer protects your privacy with its fully client-side, no-data-collection design." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Privacy Policy</p>
  </div>

  <article class="prose">
    <h1>Privacy Policy</h1>

    <p class="post-meta">Effective Date: February 17, 2026</p>

    <h2>1. Introduction</h2>
    <p>Welcome to the <strong>RSA Key Visualizer</strong>, an educational static web application designed to help users understand the mathematical foundations of RSA cryptography through interactive visualizations. This Privacy Policy explains our practices regarding any information related to your use of the tool. We are committed to the highest standards of privacy protection.</p>

    <p>The RSA Key Visualizer is a <strong>fully client-side</strong> application that runs entirely in your web browser. <strong>We do not collect, store, transmit, or process any personal data or user input</strong>. All computations, inputs, and generated outputs remain exclusively on your device. This policy is intended to provide complete transparency and reassure users that their privacy is fully respected.</p>

    <h2>2. Information We Do Not Collect</h2>
    <p>Because the application operates without any server interaction, we do not collect any of the following:</p>
    <ul>
      <li><strong>Personal Identifiable Information</strong> — names, email addresses, phone numbers, or any other identifying details</li>
      <li><strong>Usage or Technical Data</strong> — IP addresses, browser fingerprints, device information, operating system details, or geolocation</li>
      <li><strong>Input Content</strong> — prime numbers, messages, keys, ciphertexts, or any other values you enter into the tool</li>
      <li><strong>Analytics or Tracking Data</strong> — no tracking pixels, cookies, localStorage for analytics, or third-party scripts that monitor behavior</li>
    </ul>

    <p>All RSA calculations (key generation, encryption, decryption) are performed using JavaScript in your browser. No data ever leaves your device or reaches any server under our control.</p>

    <h2>3. How the Application Works</h2>
    <p>When you use the RSA Key Visualizer:</p>
    <ul>
      <li>You enter small prime numbers or messages directly in the browser forms</li>
      <li>All mathematical operations (modular exponentiation, inverse calculation, etc.) occur locally using built-in JavaScript BigInt</li>
      <li>Results are displayed immediately in the same browser session</li>
      <li>No data is sent to us, saved persistently, or shared with third parties</li>
    </ul>

    <p>The application may use your browser’s temporary session memory while the page is open, but this is cleared automatically when you close the tab or refresh the page.</p>

    <h2>4. Third-Party Services and Dependencies</h2>
    <p>We do not integrate any third-party analytics, advertising, or tracking services. The application uses only open-source libraries (SvelteKit, Bootstrap) loaded either locally or via trusted CDNs that do not collect user data. GitHub Pages (our hosting platform) may log standard server access requests, but these logs contain no personal information beyond basic HTTP metadata and are not linked to individual users or tool inputs.</p>

    <h2>5. Cookies and Similar Technologies</h2>
    <p>The RSA Key Visualizer <strong>does not use cookies</strong>, web beacons, localStorage for tracking, or any persistent identifiers. Every visit is completely <strong>stateless</strong> from our perspective.</p>

    <h2>6. Security Considerations</h2>
    <p>While we collect no data, we recommend the following best practices:</p>
    <ul>
      <li>Use a modern, up-to-date browser with strong security settings</li>
      <li>Avoid entering real sensitive data (the tool is educational only)</li>
      <li>Do not share screenshots containing private keys or messages</li>
    </ul>

    <h2>7. Children’s Privacy</h2>
    <p>This educational tool is not directed to children under the age of 13. We do not knowingly collect or solicit information from children. If you believe a child has provided information, please contact us.</p>

    <h2>8. Changes to This Privacy Policy</h2>
    <p>We may revise this Privacy Policy occasionally. The updated version will be posted here with a new effective date. Continued use of the tool after changes constitutes acceptance of the revised policy.</p>

    <h2>9. Contact</h2>
    <p>For any questions about this Privacy Policy, feel free to open an issue on the project’s GitHub repository.</p>

    <p class="italic-note">The RSA Key Visualizer is built with <strong>privacy by design</strong>. Your inputs never leave your browser — explore RSA mathematics with complete confidence.</p>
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