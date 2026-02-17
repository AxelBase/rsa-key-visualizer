<script>
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Step-by-Step: How RSA Key Pairs Are Generated | RSA Key Visualizer Blog</title>
  <meta name="description" content="Follow the exact mathematical steps of RSA key pair generation using small primes, from computing n and φ(n) to finding the private exponent through modular inverse." />
  <meta property="og:title" content="Step-by-Step: How RSA Key Pairs Are Generated | RSA Key Visualizer Blog" />
  <meta property="og:description" content="Follow the exact mathematical steps of RSA key pair generation using small primes, from computing n and φ(n) to finding the private exponent through modular inverse." />
  <meta property="og:url" content="{base}/blog/posts/post2" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Step-by-Step: How RSA Key Pairs Are Generated</p>
  </div>

  <article class="prose">
    <h1>Step-by-Step: How RSA Key Pairs Are Generated</h1>
    
    <p class="post-meta">Published: February 12, 2026</p>
    
    <p>Generating an RSA key pair is the foundation of the entire algorithm. The process involves simple arithmetic operations that become secure only because of the difficulty of reversing them with large numbers. Using small primes makes every calculation visible and educational.</p>
    
    <h2>Choosing the Primes</h2>
    <p>The first step is to select two distinct prime numbers, called p and q. In real systems these are enormous, but for learning we use small values such as sixty-one and fifty-three. The tool immediately checks that both inputs are prime and different, preventing common mistakes.</p>
    
    <h2>Computing the Modulus n</h2>
    <p>Multiply p and q to get n. This becomes the shared part of both the public and private keys. For example, sixty-one times fifty-three equals three thousand two hundred thirty-three. Anyone can compute n from p and q, but factoring n back into p and q is hard when n is very large.</p>
    
    <h2>Calculating Euler's Totient Function</h2>
    <p>Next compute phi of n, which counts how many integers from one to n-1 are coprime to n. The formula is phi equals p minus one times q minus one. In our example, sixty times fifty-two equals three thousand one hundred twenty. This value is crucial because the exponents must be chosen relative to it.</p>
    
    <h2>Selecting the Public Exponent e</h2>
    <p>Choose a number e that is coprime to phi of n, meaning their greatest common divisor is one. A common choice is sixty-five thousand five hundred thirty-seven because it is prime and works with most phi values. The tool tries this first and falls back to smaller values only if necessary.</p>
    
    <h2>Finding the Private Exponent d</h2>
    <p>The final step is to compute d as the modular inverse of e modulo phi of n. This means finding a number d such that e times d leaves a remainder of one when divided by phi. The extended Euclidean algorithm performs this efficiently. Once d is found, the key pair is complete: public key is n and e, private key is n and d.</p>
    
    <p>Seeing these steps laid out clearly shows why RSA works. The public information reveals n and e, but recovering d requires knowing phi, which in turn requires factoring n. This asymmetry is the heart of the security.</p>
    
    <p class="italic-note">Next article explores why prime numbers and the totient function are so critical to RSA strength.</p>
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