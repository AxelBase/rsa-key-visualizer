<script>
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Encryption Demystified: Modular Exponentiation in Action | RSA Key Visualizer Blog</title>
  <meta name="description" content="Explore how RSA encryption transforms a message using modular exponentiation with the public key, and why small examples make the process clear and intuitive." />
  <meta property="og:title" content="Encryption Demystified: Modular Exponentiation in Action | RSA Key Visualizer Blog" />
  <meta property="og:description" content="Explore how RSA encryption transforms a message using modular exponentiation with the public key, and why small examples make the process clear and intuitive." />
  <meta property="og:url" content="{base}/blog/posts/post4" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Encryption Demystified: Modular Exponentiation in Action</p>
  </div>

  <article class="prose">
    <h1>Encryption Demystified: Modular Exponentiation in Action</h1>
    
    <p class="post-meta">Published: February 16, 2026</p>
    
    <p>RSA encryption turns a plaintext message into ciphertext using only the public key, which anyone can know. The operation is simple in appearance yet powerful in practice: raise the message to the power of the public exponent and take the remainder when divided by the modulus. This modular exponentiation is the core of the one-way function that makes RSA secure.</p>
    
    <h2>The Encryption Formula</h2>
    <p>Given a message m that is smaller than n, the ciphertext c equals m raised to e modulo n. The visualizer lets you input any small integer message along with n and e from a generated key pair. It computes the result instantly and shows the step clearly. Because everything stays small, you see that even with a large exponent like sixty-five thousand five hundred thirty-seven, the final value never exceeds n minus one.</p>
    
    <h2>Why Modular Arithmetic Keeps Numbers Manageable</h2>
    <p>Without the modulo operation, raising a number to a high power would produce enormous results that are impossible to handle. Modular reduction brings the intermediate values back down at every step. The tool uses an efficient algorithm called square-and-multiply, which dramatically reduces the number of multiplications needed. Watching this process helps you appreciate why encryption remains fast even with huge exponents in real systems.</p>
    
    <h2>Message Constraints and Why They Exist</h2>
    <p>The message must satisfy zero less than m less than n. If m equals or exceeds n, the result would not be reversible uniquely. The visualizer enforces this rule and provides a clear error message when violated. This small constraint teaches an important lesson: RSA encrypts numbers in the range zero to n minus one, which in practice means messages are padded or broken into blocks smaller than the modulus.</p>
    
    <h2>Seeing the One-Way Nature</h2>
    <p>Anyone can take m, compute m to the power e modulo n, and get c. But reversing that without d is believed to be as hard as factoring n. Small examples let you encrypt different messages and observe that the outputs look random and unrelated to the inputs. This randomness is exactly what provides confidentiality when the private key remains secret.</p>
    
    <h2>Building Confidence Through Repetition</h2>
    <p>Try encrypting several messages with the same key pair. Notice how the same message always produces the same ciphertext, a property called determinism that is useful for teaching but requires padding in real applications to prevent patterns. These experiments solidify the understanding that encryption is public and safe to perform.</p>
    
    <p class="italic-note">The following article explains how decryption reverses this process perfectly.</p>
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