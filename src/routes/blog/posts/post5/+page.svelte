<script>
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Decryption Magic: Recovering the Original Message | RSA Key Visualizer Blog</title>
  <meta name="description" content="See how RSA decryption uses the private exponent to reverse encryption exactly, demonstrating why the modular inverse is the key to recovering the original plaintext." />
  <meta property="og:title" content="Decryption Magic: Recovering the Original Message | RSA Key Visualizer Blog" />
  <meta property="og:description" content="See how RSA decryption uses the private exponent to reverse encryption exactly, demonstrating why the modular inverse is the key to recovering the original plaintext." />
  <meta property="og:url" content="{base}/blog/posts/post5" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Decryption Magic: Recovering the Original Message</p>
  </div>

  <article class="prose">
    <h1>Decryption Magic: Recovering the Original Message</h1>
    
    <p class="post-meta">Published: February 18, 2026</p>
    
    <p>Decryption is the counterpart to encryption in RSA. It takes the ciphertext produced by the public key and applies the private key to restore the exact original message. The operation mirrors encryption but uses the secret exponent d instead of e. The visualizer makes this symmetry obvious by showing identical modular exponentiation with different exponents.</p>
    
    <h2>The Decryption Formula</h2>
    <p>Given ciphertext c, compute m equals c raised to d modulo n. Because d is the modular inverse of e with respect to phi of n, the mathematics guarantees that this returns the starting message. In the tool, you input c along with n and d from your key pair, and the result appears instantly with a clear step display.</p>
    
    <h2>Why the Inverse Works</h2>
    <p>Euler's theorem ensures that when e and d are inverses modulo phi, raising to e and then to d is equivalent to raising to one modulo n. For any message m coprime to n, m to the power one modulo n equals m. Even when m shares factors with n, the Chinese Remainder Theorem extends the proof to cover all cases. Small examples let you verify this property manually if desired.</p>
    
    <h2>Round-Trip Verification</h2>
    <p>Encrypt a message, copy the resulting ciphertext, then decrypt it using the private key. The visualizer should return exactly the same number you started with. This simple test proves correctness and builds trust in the algorithm. Try it with different messages and observe that the recovery is perfect every time.</p>
    
    <h2>Security Implications of Decryption</h2>
    <p>Only the holder of d can perform this reversal efficiently. Everyone else faces the same difficulty as breaking the one-way function. The tool emphasizes this by letting you attempt decryption with incorrect d values, producing garbage that demonstrates why the private exponent must remain secret.</p>
    
    <h2>Educational Power of Seeing Both Sides</h2>
    <p>Watching encryption and decryption side by side reveals RSA's elegance. The same modular exponentiation function serves both purposes, differing only in the exponent used. This symmetry is a beautiful aspect of the mathematics and becomes intuitive through repeated small-scale practice.</p>
    
    <p class="italic-note">Continue with the next article on common input mistakes and how the visualizer helps avoid them.</p>
  </article>
</div>

<style>
  .post-layout {
    max-width: 800px;
    padding-top: 2rem;
    padding-bottom: 4rem;
    margin: 0 auto;
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
    font-size: 0.95rem;
    color: var(--color-text-muted);
  }

  .breadcrumbs a {
    color: var(--brand-curry);
    text-decoration: none;
    transition: color 0.2s ease;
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
  }

  .prose .post-meta {
    color: var(--color-text-muted);
    font-size: 0.95rem;
    margin-bottom: 2.5rem;
    border-bottom: 1px solid var(--glass-border);
    padding-bottom: 1rem;
    font-style: italic;
  }

  .prose h1 {
    font-size: 2.6rem;
    font-weight: 700;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, var(--brand-curry), #d4c402);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .prose h2 {
    font-size: 1.95rem;
    font-weight: 600;
    margin: 3rem 0 1.25rem;
    color: var(--brand-curry);
    border-bottom: 1px solid var(--glass-border);
    padding-bottom: 0.6rem;
  }

  .prose p {
    margin-bottom: 1.4rem;
    font-size: 1.08rem;
    color: var(--color-text-main);
  }

  .prose .italic-note {
    font-style: italic;
    color: var(--color-text-muted);
    text-align: center;
    margin: 3.5rem 0 1rem;
    font-size: 1.05rem;
    border-top: 1px dashed var(--glass-border);
    padding-top: 1.5rem;
  }

  /* Responsive adjustments */
  @media (max-width: 768px) {
    .prose h1 {
      font-size: 2.2rem;
    }
    .prose h2 {
      font-size: 1.75rem;
    }
    .post-layout {
      padding-left: 1rem;
      padding-right: 1rem;
    }
  }
</style>